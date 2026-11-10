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

        const check = await query('SELECT id FROM collaboration_requests WHERE id = ?', [requestId]);
        if (check.rows.length === 0) return notFoundResponse("Request not found");

        const body = await request.json();

        await query(
            `UPDATE collaboration_requests SET
            status = ?,
            updated_at = NOW()
            WHERE id = ?`,
            [body.status, requestId]
        );

        const updatedResult = await query('SELECT * FROM collaboration_requests WHERE id = ?', [requestId]);

        return successResponse(updatedResult.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

export async function POST(
    request: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    return PUT(request, context);
}
