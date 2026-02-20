import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, createdResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/admin/services
export async function GET(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const result = await query(`
            SELECT s.*, c.name as category_name
            FROM services s
            LEFT JOIN categories c ON s.category_id = c.id
            ORDER BY s.display_order ASC, s.created_at DESC
        `);
        return successResponse(result.rows);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// POST /api/admin/services
export async function POST(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const body = await request.json();

        if (!body.title || !body.slug) {
            return serverErrorResponse(new Error("Title and Slug are required"));
        }

        await query(
            `INSERT INTO services
            (title, slug, description, icon, category_id, category, features, difficulty, overview, curriculum, price_sgu, price_public, schedule_date, exam_date, registration_deadline, whatsapp_contact, email_contact, is_active, display_order, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
            [
                body.title,
                body.slug,
                body.description || null,
                body.icon || 'Briefcase',
                body.category_id || null, // FK
                body.category || null,    // Maintaining old field for backwards compatibility if needed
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
                body.display_order || 0
            ]
        );

        const newResult = await query('SELECT * FROM services WHERE id = LAST_INSERT_ID()');
        return createdResponse(newResult.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}
