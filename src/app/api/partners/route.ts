import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { successResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/partners?type=government or ?type=industry or ?all=true
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const type = searchParams.get('type');
        const showAll = searchParams.get('all') === 'true';

        let queryText = 'SELECT * FROM partners';
        const params: any[] = [];
        const whereClauses: string[] = [];

        if (!showAll) {
            whereClauses.push('is_active = ?');
            params.push(true);
        }

        if (type) {
            whereClauses.push('partner_type = ?');
            params.push(type);
        }

        if (whereClauses.length > 0) {
            queryText += ' WHERE ' + whereClauses.join(' AND ');
        }

        queryText += ' ORDER BY order_index ASC, id ASC';

        const result = await query(queryText, params);
        return successResponse(result.rows, "Partners retrieved successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
