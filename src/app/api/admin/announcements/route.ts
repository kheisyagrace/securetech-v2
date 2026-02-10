import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, createdResponse, errorResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/admin/announcements - Get all announcements (including inactive)
export async function GET(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const result = await query('SELECT * FROM announcements ORDER BY created_at DESC');
        return successResponse(result.rows);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// POST /api/admin/announcements - Create announcement
export async function POST(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const body = await request.json();
        const { title, text, link_url, link_label, start_date, end_date, is_active } = body;

        if (!text) {
            return errorResponse("Announcement text is required");
        }
        if (!start_date || !end_date) {
            return errorResponse("Start date and end date are required");
        }

        const titleVal = title || '📢 Pengumuman';
        const linkLabelVal = link_label || 'Lihat selengkapnya';
        const isActiveVal = is_active !== undefined ? is_active : true;

        await query(
            `INSERT INTO announcements 
            (title, text, link_url, link_label, start_date, end_date, is_active, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
            [titleVal, text, link_url || null, linkLabelVal, new Date(start_date), new Date(end_date), isActiveVal]
        );

        const result = await query('SELECT * FROM announcements ORDER BY id DESC LIMIT 1');
        return createdResponse(result.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}
