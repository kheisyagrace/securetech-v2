import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// GET - Get all collaboration requests
export async function GET(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const result = await query('SELECT * FROM collaboration_requests ORDER BY created_at DESC');
        return successResponse(result.rows);
    } catch (error) {
        return serverErrorResponse(error);
    }
}
