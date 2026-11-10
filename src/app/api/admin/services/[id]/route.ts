import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, notFoundResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// PUT /api/admin/services/[id]
export async function PUT(
    request: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await context.params;
        const serviceId = parseInt(id);

        const check = await query('SELECT id FROM services WHERE id = ?', [serviceId]);
        if (check.rows.length === 0) return notFoundResponse("Service not found");

        const body = await request.json();

        await query(
            `UPDATE services SET
            title = ?,
            slug = ?,
            description = ?,
            icon = ?,
            category_id = ?,
            category = ?,
            features = ?,
            difficulty = ?,
            overview = ?,
            curriculum = ?,
            price_sgu = ?,
            price_public = ?,
            schedule_date = ?,
            exam_date = ?,
            registration_deadline = ?,
            whatsapp_contact = ?,
            email_contact = ?,
            is_active = ?,
            display_order = ?,
            updated_at = NOW()
            WHERE id = ?`,
            [
                body.title,
                body.slug,
                body.description || null,
                body.icon || 'Briefcase',
                body.category_id || null, // FK
                body.category || null,    // old field
                body.features ? JSON.stringify(body.features) : null,
                body.difficulty || 'Beginner',
                body.overview || null,
                body.curriculum ? JSON.stringify(body.curriculum) : null,
                body.price_sgu || null,
                body.price_public || null,
                body.schedule_date || null,
                body.exam_date || null,
                body.registration_deadline || null,
                body.whatsapp_contact || null,
                body.email_contact || null,
                body.is_active !== undefined ? body.is_active : true,
                body.display_order || 0,
                serviceId
            ]
        );

        const updatedResult = await query('SELECT * FROM services WHERE id = ?', [serviceId]);
        return successResponse(updatedResult.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// DELETE /api/admin/services/[id]
export async function DELETE(
    request: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await context.params;
        const serviceId = parseInt(id);

        await query('DELETE FROM services WHERE id = ?', [serviceId]);
        return successResponse(null, "Service deleted successfully");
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
