import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, notFoundResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// PUT - Update collaboration request status
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await params;
        const requestId = parseInt(id);

        const check = await query('SELECT id FROM collaboration_requests WHERE id = $1', [requestId]);
        if (check.rows.length === 0) return notFoundResponse("Request not found");

        const body = await request.json();

        const result = await query(
            `UPDATE collaboration_requests SET
            status = $1,
            updated_at = NOW()
            WHERE id = $2
            RETURNING *`,
            [body.status, requestId]
        );

        return successResponse(result.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}
