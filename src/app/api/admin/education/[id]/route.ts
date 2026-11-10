import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, notFoundResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// PUT /api/admin/education/[id]
export async function PUT(
    request: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await context.params;
        const educationId = parseInt(id);

        const check = await query('SELECT id FROM education WHERE id = ?', [educationId]);
        if (check.rows.length === 0) return notFoundResponse("Education program not found");

        const body = await request.json();

        await query(
            `UPDATE education SET
            title = ?,
            slug = ?,
            description = ?,
            program_type = ?,
            duration = ?,
            level = ?,
            instructor = ?,
            url = ?,
            is_active = ?,
            display_order = ?,
            updated_at = NOW()
            WHERE id = ?`,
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
                body.display_order || 0,
                educationId
            ]
        );

        const updatedResult = await query('SELECT * FROM education WHERE id = ?', [educationId]);
        return successResponse(updatedResult.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// DELETE /api/admin/education/[id]
export async function DELETE(
    request: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await context.params;
        const educationId = parseInt(id);

        await query('DELETE FROM education WHERE id = ?', [educationId]);
        return successResponse(null, "Education program deleted successfully");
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
