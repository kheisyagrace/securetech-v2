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

        const check = await query('SELECT id FROM team_members WHERE id = $1', [memberId]);
        if (check.rows.length === 0) return notFoundResponse("Member not found");

        const body = await request.json();

        const result = await query(
            `UPDATE team_members SET
            full_name = $1,
            title = $2,
            role = $3,
            bio = $4,
            photo_url = $5,
            email = $6,
            phone = $7,
            research_interests = $8,
            order_index = $9,
            is_active = $10,
            updated_at = NOW()
            WHERE id = $11
            RETURNING *`,
            [
                body.full_name,
                body.title,
                body.role,
                body.bio,
                body.photo_url,
                body.email,
                body.phone,
                body.research_interests,
                body.order_index,
                body.is_active,
                memberId
            ]
        );

        return successResponse(result.rows[0]);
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

        await query('DELETE FROM team_members WHERE id = $1', [memberId]);

        return successResponse(null, "Member deleted successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
