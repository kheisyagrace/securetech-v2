import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, createdResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/admin/education
export async function GET(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const result = await query('SELECT * FROM education ORDER BY display_order ASC, created_at DESC');
        return successResponse(result.rows);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// POST /api/admin/education
export async function POST(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const body = await request.json();

        if (!body.title || !body.slug || !body.program_type) {
            return serverErrorResponse(new Error("Title, Slug, and Program Type are required"));
        }

        await query(
            `INSERT INTO education
            (title, slug, description, program_type, duration, level, instructor, url, is_active, display_order, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
            [
                body.title,
                body.slug,
                body.description || null,
                body.program_type,
                body.duration || null,
                body.level || null,
                body.instructor || null,
                body.url || null,
                body.is_active !== undefined ? body.is_active : true,
                body.display_order || 0
            ]
        );

        const newResult = await query('SELECT * FROM education WHERE id = LAST_INSERT_ID()');
        return createdResponse(newResult.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}
