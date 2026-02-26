import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, createdResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/admin/awards
export async function GET(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const result = await query('SELECT * FROM awards ORDER BY year DESC');
        return successResponse(result.rows);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// POST /api/admin/awards
export async function POST(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const body = await request.json();

        if (!body.title) {
            return serverErrorResponse(new Error("Title is required"));
        }

        await query(
            `INSERT INTO awards
            (title, description, recipient, awarding_body, year, image_url, video_url, url, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
            [
                body.title,
                body.description || null,
                body.recipient || null,
                body.awarding_body || null,
                body.year ? parseInt(body.year) : null,
                body.image_url || null,
                body.video_url || null,
                body.url || null,
            ]
        );

        const newResult = await query('SELECT * FROM awards WHERE id = LAST_INSERT_ID()');
        return createdResponse(newResult.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}
