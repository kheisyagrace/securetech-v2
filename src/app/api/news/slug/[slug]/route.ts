import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { successResponse, notFoundResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/news/slug/[slug]
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ slug: string }> }
) {
    try {
        const { slug } = await params;

        const result = await query('SELECT * FROM news_events WHERE slug = $1', [slug]);

        if (result.rows.length === 0) {
            return notFoundResponse("Article not found");
        }

        return successResponse(result.rows[0], "Article retrieved successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
