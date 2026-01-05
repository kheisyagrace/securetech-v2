import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, errorResponse, notFoundResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// PUT /api/admin/news/[id] - Update news
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await params;
        const newsId = parseInt(id);

        const check = await query('SELECT id FROM news_events WHERE id = $1', [newsId]);
        if (check.rows.length === 0) return notFoundResponse("News not found");

        const body = await request.json();
        const { title, slug, type, excerpt, content, author, event_date, status, is_featured } = body;

        const isPublished = status === "published";
        const eventDateVal = event_date ? new Date(event_date) : null;

        const result = await query(
            `UPDATE news_events SET
            title = $1,
            slug = $2,
            type = $3,
            excerpt = $4,
            content = $5,
            author = $6,
            event_date = $7,
            status = $8,
            is_published = $9,
            is_featured = $10,
            updated_at = NOW()
            WHERE id = $11
            RETURNING *`,
            [title, slug, type, excerpt, content, author, eventDateVal, status, isPublished, is_featured, newsId]
        );

        return successResponse(result.rows[0], "News updated successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// DELETE /api/admin/news/[id] - Delete news
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await params;
        const newsId = parseInt(id);

        await query('DELETE FROM news_events WHERE id = $1', [newsId]);

        return successResponse(null, "News deleted successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
