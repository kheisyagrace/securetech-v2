import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { successResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/education
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const page = parseInt(searchParams.get("page") || "1");
        const limit = parseInt(searchParams.get("limit") || "100");
        const is_active = searchParams.get("is_active") !== "false";

        // Calculate offset
        const offset = (page - 1) * limit;

        // Base where clause
        let whereClause = "WHERE is_active = ?";
        let queryParams: any[] = [is_active];

        // Get total count
        const countResult = await query(`SELECT COUNT(*) as total FROM education ${whereClause}`, queryParams);
        const total = countResult.rows[0]?.total || 0;

        // Get paginated results
        const result = await query(
            `SELECT * FROM education ${whereClause} ORDER BY display_order ASC, created_at DESC LIMIT ${offset}, ${limit}`,
            queryParams
        );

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
        }, "Education programs retrieved successfully");
    } catch (error) {
        console.error('Education API error:', error);
        return serverErrorResponse(error);
    }
}
