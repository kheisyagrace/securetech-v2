import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, createdResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/admin/service-experts
export async function GET(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const result = await query(`
            SELECT se.*, c.name as category_name 
            FROM service_experts se
            LEFT JOIN categories c ON se.category_id = c.id
            ORDER BY se.created_at DESC
        `);
        return successResponse(result.rows);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// POST /api/admin/service-experts
export async function POST(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const body = await request.json();

        if (!body.category_id || !body.name || !body.role) {
            return Response.json(
                { success: false, error: "Category, Name, and Role are required" },
                { status: 400 }
            );
        }

        await query(
            `INSERT INTO service_experts
            (category_id, name, role, image_url, linkedin_url, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, NOW(), NOW())`,
            [
                body.category_id,
                body.name,
                body.role,
                body.image_url || null,
                body.linkedin_url || null
            ]
        );

        const newResult = await query('SELECT * FROM service_experts WHERE id = LAST_INSERT_ID()');
        return createdResponse(newResult.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}
