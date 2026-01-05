import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, notFoundResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// PUT /api/admin/heroes/[id]
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await params;
        const heroId = parseInt(id);

        const check = await query('SELECT id FROM heroes WHERE id = $1', [heroId]);
        if (check.rows.length === 0) return notFoundResponse("Hero not found");

        const body = await request.json();
        const { title, mission_statement, tagline, background_image_url, is_active } = body;

        const result = await query(
            `UPDATE heroes SET
            title = $1,
            mission_statement = $2,
            tagline = $3,
            background_image_url = $4,
            is_active = $5,
            updated_at = NOW()
            WHERE id = $6
            RETURNING *`,
            [
                title,
                mission_statement,
                tagline,
                background_image_url,
                is_active,
                heroId
            ]
        );

        return successResponse(result.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// DELETE /api/admin/heroes/[id]
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await params;
        const heroId = parseInt(id);

        await query('DELETE FROM heroes WHERE id = $1', [heroId]);

        return successResponse(null, "Hero deleted successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
