import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, notFoundResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// PUT /api/admin/team-members/[id]
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await params;
        const memberId = parseInt(id);

        const check = await query('SELECT id FROM team_members WHERE id = ?', [memberId]);
        if (check.rows.length === 0) return notFoundResponse("Member not found");

        const body = await request.json();

        await query(
            `UPDATE team_members SET
            full_name = ?,
            title = ?,
            role = ?,
            bio = ?,
            photo_url = ?,
            email = ?,
            phone = ?,
            research_interests = ?,
            order_index = ?,
            is_active = ?,
            updated_at = NOW()
            WHERE id = ?`,
            [
                body.full_name,
                body.title,
                body.role,
                body.bio,
                body.photo_url,
                body.email,
                body.phone,
                JSON.stringify(body.research_interests),
                body.order_index,
                body.is_active,
                memberId
            ]
        );

        const updatedResult = await query('SELECT * FROM team_members WHERE id = ?', [memberId]);

        return successResponse(updatedResult.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// DELETE /api/admin/team-members/[id]
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await params;
        const memberId = parseInt(id);

        await query('DELETE FROM team_members WHERE id = ?', [memberId]);

        return successResponse(null, "Member deleted successfully");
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
