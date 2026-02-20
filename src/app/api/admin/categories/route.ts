import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, createdResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/admin/categories
export async function GET(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const result = await query('SELECT * FROM categories ORDER BY display_order ASC, created_at DESC');
        return successResponse(result.rows);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// POST /api/admin/categories
export async function POST(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const body = await request.json();

        if (!body.name || !body.slug) {
            return serverErrorResponse(new Error("Name and Slug are required"));
        }

        await query(
            `INSERT INTO categories
            (name, slug, description, logo_url, is_active, display_order, show_experts, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
            [
                body.name,
                body.slug,
                body.description || null,
                body.logo_url || null,
                body.is_active !== undefined ? body.is_active : true,
                body.display_order || 0,
                body.show_experts !== undefined ? body.show_experts : true
            ]
        );

        const newResult = await query('SELECT * FROM categories WHERE id = LAST_INSERT_ID()');
        return createdResponse(newResult.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}
