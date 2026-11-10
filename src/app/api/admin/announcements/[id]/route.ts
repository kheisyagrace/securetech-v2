import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, errorResponse, notFoundResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// PUT /api/admin/announcements/[id] - Update announcement
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await params;
        const announcementId = parseInt(id);

        const check = await query('SELECT id FROM announcements WHERE id = ?', [announcementId]);
        if (check.rows.length === 0) return notFoundResponse("Announcement not found");

        const body = await request.json();
        const { title, text, link_url, link_label, start_date, end_date, is_active } = body;

        if (!text) {
            return errorResponse("Announcement text is required");
        }

        const startDateVal = start_date ? new Date(start_date) : null;
        const endDateVal = end_date ? new Date(end_date) : null;

        await query(
            `UPDATE announcements SET
            title = ?,
            text = ?,
            link_url = ?,
            link_label = ?,
            start_date = ?,
            end_date = ?,
            is_active = ?,
            updated_at = NOW()
            WHERE id = ?`,
            [title, text, link_url || null, link_label, startDateVal, endDateVal, is_active, announcementId]
        );

        const updatedResult = await query('SELECT * FROM announcements WHERE id = ?', [announcementId]);
        return successResponse(updatedResult.rows[0], "Announcement updated successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// DELETE /api/admin/announcements/[id] - Delete announcement
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await params;
        const announcementId = parseInt(id);

        await query('DELETE FROM announcements WHERE id = ?', [announcementId]);
        return successResponse(null, "Announcement deleted successfully");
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
