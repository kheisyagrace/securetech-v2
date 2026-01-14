import { NextRequest } from "next/server";
import { cookies } from "next/headers";

import { verifyRefreshToken, generateAccessToken, generateRefreshToken } from "@/lib/auth";
import { successResponse, errorResponse, serverErrorResponse } from "@/lib/api-response";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { refresh_token } = body;

        if (!refresh_token) {
            return errorResponse("Refresh token is required");
        }

        // Verify refresh token
        const payload = verifyRefreshToken(refresh_token);
        if (!payload) {
            return errorResponse("Invalid or expired refresh token", 401);
        }

        // Generate new tokens
        const newPayload = { userId: payload.userId, email: payload.email, role: payload.role };
        const accessToken = generateAccessToken(newPayload);
        const refreshToken = generateRefreshToken(newPayload);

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
        }, "Token refreshed successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
