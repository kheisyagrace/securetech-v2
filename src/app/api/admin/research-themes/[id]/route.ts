import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, notFoundResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// PUT /api/admin/research-themes/[id]
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await params;
        const themeId = parseInt(id);

        const check = await query('SELECT id FROM research_themes WHERE id = $1', [themeId]);
        if (check.rows.length === 0) return notFoundResponse("Theme not found");

        const body = await request.json();

        const result = await query(
            `UPDATE research_themes SET
            name = $1,
            description = $2,
            icon_name = $3,
            is_active = $4,
            updated_at = NOW()
            WHERE id = $5
            RETURNING *`,
            [
                body.name,
                body.description,
                body.icon_name,
                body.is_active,
                themeId
            ]
        );

        return successResponse(result.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// DELETE /api/admin/research-themes/[id]
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await params;
        const themeId = parseInt(id);

        await query('DELETE FROM research_themes WHERE id = $1', [themeId]);

        return successResponse(null, "Theme deleted successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
