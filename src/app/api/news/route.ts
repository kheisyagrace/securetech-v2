import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { successResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/news
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const status = searchParams.get("status");
        const type = searchParams.get("type");
        const page = parseInt(searchParams.get("page") || "1");
        const limit = parseInt(searchParams.get("limit") || "10");

        // Calculate offset
        const offset = (page - 1) * limit;

        let queryText = 'SELECT * FROM news_events';
        let countQuery = 'SELECT COUNT(*) as total FROM news_events';
        const params: any[] = [];
        const conditions: string[] = [];

        if (status) {
            conditions.push('status = ?');
            params.push(status);
        }
        if (type) {
            conditions.push('type = ?');
            params.push(type);
        }

        if (conditions.length > 0) {
            const whereClause = ' WHERE ' + conditions.join(' AND ');
            queryText += whereClause;
            countQuery += whereClause;
        }

        // Note: Using string interpolation for LIMIT as MariaDB has issues with prepared statements for LIMIT
        // offset and limit are already validated as integers via parseInt
        queryText += ` ORDER BY is_featured DESC, created_at DESC LIMIT ${offset}, ${limit}`;

        // Get total count
        const countResult = await query(countQuery, params);
        const total = countResult.rows[0]?.total || 0;

        // Get paginated results
        const result = await query(queryText, params);

        // Calculate pagination metadata
        const totalPages = Math.ceil(total / limit);
        const hasNext = page < totalPages;
        const hasPrev = page > 1;

        return successResponse({
            data: result.rows,
            pagination: {
                page,
                limit,
                total,
                totalPages,
                hasNext,
                hasPrev
            }
        }, "News retrieved successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
