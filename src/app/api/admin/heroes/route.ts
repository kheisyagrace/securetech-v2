import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, createdResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/admin/heroes
export async function GET(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const result = await query('SELECT * FROM heroes ORDER BY created_at DESC');
        return successResponse(result.rows);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// POST /api/admin/heroes
export async function POST(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const body = await request.json();
        const { title, mission_statement, tagline, background_image_url, is_active } = body;

        const isActive = is_active ?? true;

        const result = await query(
            `INSERT INTO heroes 
            (title, mission_statement, tagline, background_image_url, is_active, created_at, updated_at)
            VALUES ($1, $2, $3, $4, $5, NOW(), NOW())
            RETURNING *`,
            [
                title,
                mission_statement,
                tagline,
                background_image_url,
                isActive
            ]
        );

        return createdResponse(result.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}
