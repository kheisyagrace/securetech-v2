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

        const check = await query('SELECT id FROM heroes WHERE id = ?', [heroId]);
        if (check.rows.length === 0) return notFoundResponse("Hero not found");

        const body = await request.json();
        const { title, mission_statement, tagline, background_image_url, is_active } = body;

        await query(
            `UPDATE heroes SET
            title = ?,
            mission_statement = ?,
            tagline = ?,
            background_image_url = ?,
            is_active = ?,
            updated_at = NOW()
            WHERE id = ?`,
            [
                title,
                mission_statement,
                tagline,
                background_image_url,
                is_active,
                heroId
            ]
        );

        const updatedResult = await query('SELECT * FROM heroes WHERE id = ?', [heroId]);

        return successResponse(updatedResult.rows[0]);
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

        await query('DELETE FROM heroes WHERE id = ?', [heroId]);

        return successResponse(null, "Hero deleted successfully");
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
