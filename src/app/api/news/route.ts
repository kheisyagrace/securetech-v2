import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { successResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/news
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const status = searchParams.get("status");
        const type = searchParams.get("type");

        let queryText = 'SELECT * FROM news_events';
        const params: any[] = [];
        const conditions: string[] = [];

        if (status) {
            conditions.push(`status = $${params.length + 1}`);
            params.push(status);
        }
        if (type) {
            conditions.push(`type = $${params.length + 1}`);
            params.push(type);
        }

        if (conditions.length > 0) {
            queryText += ' WHERE ' + conditions.join(' AND ');
        }

        queryText += ' ORDER BY is_featured DESC, created_at DESC';

        const result = await query(queryText, params);

        return successResponse(result.rows, "News retrieved successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
