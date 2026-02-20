import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { successResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/categories
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const is_active = searchParams.get("is_active") !== "false";

        let whereClause = "WHERE is_active = ?";
        let queryParams: any[] = [is_active];

        const result = await query(
            `SELECT * FROM categories ${whereClause} ORDER BY display_order ASC, created_at DESC`,
            queryParams
        );

        return successResponse(result.rows, "Categories retrieved successfully");
    } catch (error) {
        console.error('Categories API error:', error);
        return serverErrorResponse(error);
    }
}
