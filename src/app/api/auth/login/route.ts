import { NextRequest } from "next/server";
import { cookies } from "next/headers";

import { query } from "@/lib/db";
import { verifyPassword, generateAccessToken, generateRefreshToken } from "@/lib/auth";
import { successResponse, errorResponse, serverErrorResponse } from "@/lib/api-response";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { email, password } = body;

        // Validate required fields
        if (!email || !password) {
            return errorResponse("Email and password are required");
        }

        // Find user
        const result = await query('SELECT * FROM users WHERE email = ?', [email]);
        const user = result.rows[0];

        if (!user) {
            return errorResponse("Invalid credentials", 401);
        }

        // Verify password
        const isValid = await verifyPassword(password, user.password);
        if (!isValid) {
            return errorResponse("Invalid credentials", 401);
        }

        // Check if user is active (using deleted_at)
        if (user.deleted_at) {
            return errorResponse("Account is disabled", 403);
        }

        // Generate tokens
        const payload = { userId: user.id, email: user.email, role: user.role };
        const accessToken = generateAccessToken(payload);
        const refreshToken = generateRefreshToken(payload);

        // Set access_token cookie
        const cookieStore = await cookies();
        cookieStore.set("access_token", accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/",
            maxAge: 60 * 60 * 24, // 24 hours
        });

        return successResponse({
            access_token: accessToken,
            refresh_token: refreshToken,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        }, "Login successful");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
