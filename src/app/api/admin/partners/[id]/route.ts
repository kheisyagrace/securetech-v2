import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, notFoundResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// PUT - Update partner
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await params;
        const partnerId = parseInt(id);

        const check = await query('SELECT id FROM partners WHERE id = ?', [partnerId]);
        if (check.rows.length === 0) return notFoundResponse("Partner not found");

        const body = await request.json();

        await query(
            `UPDATE partners SET
            name = ?,
            partner_type = ?,
            logo_url = ?,
            website_url = ?,
            description = ?,
            testimonial = ?,
            is_active = ?,
            order_index = ?,
            updated_at = NOW()
            WHERE id = ?`,
            [
                body.name || null,
                body.partner_type || 'industry',
                body.logo_url || null,
                body.website_url || null,
                body.description || null,
                body.testimonial || null,
                body.is_active ?? true,
                body.order_index ?? 0,
                partnerId
            ]
        );

        return successResponse(null, "Partner updated successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// DELETE - Delete partner
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await params;
        const partnerId = parseInt(id);

        const check = await query('SELECT id FROM partners WHERE id = ?', [partnerId]);
        if (check.rows.length === 0) return notFoundResponse("Partner not found");

        await query('DELETE FROM partners WHERE id = ?', [partnerId]);
        return successResponse(null, "Partner deleted successfully");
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

