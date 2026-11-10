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

        const check = await query('SELECT id FROM news_events WHERE id = ?', [newsId]);
        if (check.rows.length === 0) return notFoundResponse("News not found");

        const body = await request.json();
        const { title, slug, type, excerpt, content, author, event_date, status, is_featured, imageUrl, link_type, external_url } = body;

        // Validate link_type and external_url
        const linkTypeVal = link_type || 'inside';
        if (linkTypeVal === 'outside' && !external_url) {
            return errorResponse("External URL is required when link type is 'outside'");
        }
        if (linkTypeVal === 'inside' && !content) {
            return errorResponse("Content is required when link type is 'inside'");
        }

        const isPublished = status === "published";
        const eventDateVal = event_date ? new Date(event_date) : null;

        await query(
            `UPDATE news_events SET
            title = ?,
            slug = ?,
            type = ?,
            excerpt = ?,
            content = ?,
            image_url = ?,
            author = ?,
            event_date = ?,
            status = ?,
            is_published = ?,
            is_featured = ?,
            link_type = ?,
            external_url = ?,
            updated_at = NOW()
            WHERE id = ?`,
            [title, slug, type, excerpt, content || '', imageUrl, author, eventDateVal, status, isPublished, is_featured, linkTypeVal, external_url || null, newsId]
        );

        const updatedResult = await query('SELECT * FROM news_events WHERE id = ?', [newsId]);

        return successResponse(updatedResult.rows[0], "News updated successfully");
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

        await query('DELETE FROM news_events WHERE id = ?', [newsId]);

        return successResponse(null, "News deleted successfully");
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
