import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, notFoundResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// PUT /api/admin/awards/[id]
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await params;
        const awardId = parseInt(id);

        const check = await query('SELECT id FROM awards WHERE id = ?', [awardId]);
        if (check.rows.length === 0) return notFoundResponse("Award not found");

        const body = await request.json();

        await query(
            `UPDATE awards SET
            title = ?, description = ?, recipient = ?,
            awarding_body = ?, year = ?, image_url = ?,
            video_url = ?, url = ?, updated_at = NOW()
            WHERE id = ?`,
            [
                body.title,
                body.description || null,
                body.recipient || null,
                body.awarding_body || null,
                body.year ? parseInt(body.year) : null,
                body.image_url || null,
                body.video_url || null,
                body.url || null,
                awardId,
            ]
        );

        const updatedResult = await query('SELECT * FROM awards WHERE id = ?', [awardId]);
        return successResponse(updatedResult.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// DELETE /api/admin/awards/[id]
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await params;
        const awardId = parseInt(id);

        await query('DELETE FROM awards WHERE id = ?', [awardId]);
        return successResponse(null, "Award deleted successfully");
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
