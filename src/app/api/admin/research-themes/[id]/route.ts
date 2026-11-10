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

        const check = await query('SELECT id FROM research_themes WHERE id = ?', [themeId]);
        if (check.rows.length === 0) return notFoundResponse("Theme not found");

        const body = await request.json();

        await query(
            `UPDATE research_themes SET
            name = ?,
            description = ?,
            icon_name = ?,
            is_active = ?,
            updated_at = NOW()
            WHERE id = ?`,
            [
                body.name,
                body.description,
                body.icon_name,
                body.is_active,
                themeId
            ]
        );

        const updatedResult = await query('SELECT * FROM research_themes WHERE id = ?', [themeId]);

        return successResponse(updatedResult.rows[0]);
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

        await query('DELETE FROM research_themes WHERE id = ?', [themeId]);

        return successResponse(null, "Theme deleted successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}

export async function POST(
    request: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    const override = request.headers.get("x-http-method-override") || request.nextUrl.searchParams.get("_method");
    if (override?.toUpperCase() === "DELETE") {
        return DELETE(request, context);
    }
    return PUT(request, context);
}
