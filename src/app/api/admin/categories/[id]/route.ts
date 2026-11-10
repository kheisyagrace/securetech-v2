import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, notFoundResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// PUT /api/admin/categories/[id]
export async function PUT(
    request: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await context.params;
        const categoryId = parseInt(id);

        const check = await query('SELECT id FROM categories WHERE id = ?', [categoryId]);
        if (check.rows.length === 0) return notFoundResponse("Category not found");

        const body = await request.json();

        await query(
            `UPDATE categories SET
            name = ?,
            slug = ?,
            description = ?,
            logo_url = ?,
            is_active = ?,
            display_order = ?,
            show_experts = ?,
            updated_at = NOW()
            WHERE id = ?`,
            [
                body.name,
                body.slug,
                body.description || null,
                body.logo_url || null,
                body.is_active !== undefined ? body.is_active : true,
                body.display_order || 0,
                body.show_experts !== undefined ? body.show_experts : true,
                categoryId
            ]
        );

        const updatedResult = await query('SELECT * FROM categories WHERE id = ?', [categoryId]);
        return successResponse(updatedResult.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// DELETE /api/admin/categories/[id]
export async function DELETE(
    request: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await context.params;
        const categoryId = parseInt(id);

        // Check for attached services
        const attachCheck = await query('SELECT COUNT(*) as count FROM services WHERE category_id = ?', [categoryId]);
        if (attachCheck.rows[0].count > 0) {
            return serverErrorResponse(new Error("Cannot delete category while it has associated services."));
        }

        await query('DELETE FROM categories WHERE id = ?', [categoryId]);
        return successResponse(null, "Category deleted successfully");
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
