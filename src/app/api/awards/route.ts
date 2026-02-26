import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { successResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/awards
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const page = parseInt(searchParams.get("page") || "1");
        const limit = parseInt(searchParams.get("limit") || "12");
        const offset = (page - 1) * limit;

        const countResult = await query('SELECT COUNT(*) as total FROM awards');
        const total = countResult.rows[0]?.total || 0;

        const result = await query(
            `SELECT * FROM awards ORDER BY year DESC LIMIT ${offset}, ${limit}`
        );

        const totalPages = Math.ceil(total / limit);

        return successResponse({
            data: result.rows,
            pagination: { page, limit, total, totalPages, hasNext: page < totalPages, hasPrev: page > 1 }
        }, "Awards retrieved successfully");
    } catch (error) {
        console.error('Awards API error:', error);
        return serverErrorResponse(error);
    }
}
