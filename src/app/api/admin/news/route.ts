import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, createdResponse, errorResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/admin/news - Get all news (including drafts)
export async function GET(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const result = await query('SELECT * FROM news_events ORDER BY created_at DESC');
        return successResponse(result.rows);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// POST /api/admin/news - Create news
export async function POST(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const body = await request.json();
        const { title, slug, type, excerpt, content, author, event_date, status, is_featured, imageUrl, link_type, external_url } = body;

        if (!title || !slug) {
            return errorResponse("Title and slug are required");
        }

        // Validate link_type and external_url
        const linkTypeVal = link_type || 'inside';
        if (linkTypeVal === 'outside' && !external_url) {
            return errorResponse("External URL is required when link type is 'outside'");
        }
        if (linkTypeVal === 'inside' && !content) {
            return errorResponse("Content is required when link type is 'inside'");
        }

        const isPublished = status === "published";
        const isFeaturedVal = is_featured || false;
        const typeVal = type || "news";
        const statusVal = status || "draft";
        const eventDateVal = event_date ? new Date(event_date) : null;

        await query(
            `INSERT INTO news_events 
            (title, slug, type, excerpt, content, image_url, author, event_date, status, is_published, is_featured, link_type, external_url, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
            [title, slug, typeVal, excerpt, content || '', imageUrl, author, eventDateVal, statusVal, isPublished, isFeaturedVal, linkTypeVal, external_url || null]
        );

        const newNewsResult = await query('SELECT * FROM news_events WHERE slug = ?', [slug]);
        return createdResponse(newNewsResult.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

