import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { successResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/technical-reports
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const page = parseInt(searchParams.get("page") || "1");
        const limit = parseInt(searchParams.get("limit") || "12");
        const offset = (page - 1) * limit;

        const countResult = await query('SELECT COUNT(*) as total FROM technical_reports');
        const total = countResult.rows[0]?.total || 0;

        const result = await query(
            `SELECT * FROM technical_reports ORDER BY year DESC LIMIT ${offset}, ${limit}`
        );

        const reports = result.rows.map((r: any) => {
            let authors: string[] = [];
            if (r.authors) {
                if (Array.isArray(r.authors)) authors = r.authors;
                else if (typeof r.authors === 'string') {
                    try { const parsed = JSON.parse(r.authors); authors = Array.isArray(parsed) ? parsed : []; } catch { authors = []; }
                } else if (typeof r.authors === 'object') {
                    authors = Object.values(r.authors) as string[];
                }
            }
            return { ...r, authors };
        });

        const totalPages = Math.ceil(total / limit);

        return successResponse({
            data: reports,
            pagination: { page, limit, total, totalPages, hasNext: page < totalPages, hasPrev: page > 1 }
        }, "Technical reports retrieved successfully");
    } catch (error) {
        console.error('Technical reports API error:', error);
        return serverErrorResponse(error);
    }
}
