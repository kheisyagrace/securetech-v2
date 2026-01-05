import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { successResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/university-partnerships
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const showAll = searchParams.get("all") === "true";

        let queryText = 'SELECT * FROM university_partnerships';
        const params: any[] = [];

        if (!showAll) {
            queryText += ' WHERE is_active = $1';
            params.push(true);
        }

        queryText += ' ORDER BY is_featured DESC, start_year DESC';

        const result = await query(queryText, params);

        return successResponse(result.rows, "Partnerships retrieved successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
