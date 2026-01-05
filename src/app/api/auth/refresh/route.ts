import { NextRequest } from "next/server";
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

        return successResponse({
            access_token: accessToken,
            refresh_token: refreshToken,
        }, "Token refreshed successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
