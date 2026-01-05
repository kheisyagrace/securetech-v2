import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, createdResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/admin/research-themes
export async function GET(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const result = await query('SELECT * FROM research_themes ORDER BY name ASC');
        return successResponse(result.rows);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// POST /api/admin/research-themes
export async function POST(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const body = await request.json();

        const isActive = body.is_active ?? true;

        await query(
            `INSERT INTO research_themes 
            (name, description, icon_name, is_active, created_at, updated_at)
            VALUES (?, ?, ?, ?, NOW(), NOW())`,
            [
                body.name,
                body.description,
                body.icon_name,
                isActive
            ]
        );

        const newThemeResult = await query('SELECT * FROM research_themes WHERE id = LAST_INSERT_ID()');
        return createdResponse(newThemeResult.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}
