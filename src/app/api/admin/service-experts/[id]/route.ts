import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, notFoundResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// PUT /api/admin/service-experts/[id]
export async function PUT(
    request: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await context.params;
        const expertId = parseInt(id);

        const check = await query('SELECT id FROM service_experts WHERE id = ?', [expertId]);
        if (check.rows.length === 0) return notFoundResponse("Service expert not found");

        const body = await request.json();

        if (!body.category_id || !body.name || !body.role) {
            return Response.json(
                { success: false, error: "Category, Name, and Role are required" },
                { status: 400 }
            );
        }

        await query(
            `UPDATE service_experts SET
            category_id = ?,
            name = ?,
            role = ?,
            image_url = ?,
            linkedin_url = ?,
            updated_at = NOW()
            WHERE id = ?`,
            [
                body.category_id,
                body.name,
                body.role,
                body.image_url || null,
                body.linkedin_url || null,
                expertId
            ]
        );

        const updatedResult = await query('SELECT * FROM service_experts WHERE id = ?', [expertId]);
        return successResponse(updatedResult.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// DELETE /api/admin/service-experts/[id]
export async function DELETE(
    request: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await context.params;
        const expertId = parseInt(id);

        await query('DELETE FROM service_experts WHERE id = ?', [expertId]);
        return successResponse(null, "Service expert deleted successfully");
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
