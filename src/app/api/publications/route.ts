import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { successResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/publications
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const page = parseInt(searchParams.get("page") || "1");
        const limit = parseInt(searchParams.get("limit") || "12");

        // Calculate offset
        const offset = (page - 1) * limit;

        // Get total count
        const countResult = await query('SELECT COUNT(*) as total FROM publications');
        const total = countResult.rows[0]?.total || 0;

        // Get paginated results
        // Note: Using string interpolation for LIMIT as MariaDB has issues with prepared statements for LIMIT
        // offset and limit are already validated as integers via parseInt
        const result = await query(
            `SELECT * FROM publications ORDER BY year DESC, date DESC LIMIT ${offset}, ${limit}`
        );

        // Parse JSON fields - MariaDB JSON type returns objects, not strings
        const publications = result.rows.map((pub: any) => {
            // Helper to parse a JSON field into an array
            const parseJsonArray = (field: any): string[] => {
                if (!field) return [];
                if (Array.isArray(field)) return field;
                if (typeof field === 'string') {
                    try {
                        const parsed = JSON.parse(field);
                        return Array.isArray(parsed) ? parsed : [];
                    } catch {
                        return [];
                    }
                }
                if (typeof field === 'object') return Object.values(field) as string[];
                return [];
            };

            return {
                ...pub,
                authors: parseJsonArray(pub.authors),
                tags: parseJsonArray(pub.tags),
            };
        });

        // Calculate pagination metadata
        const totalPages = Math.ceil(total / limit);
        const hasNext = page < totalPages;
        const hasPrev = page > 1;

        return successResponse({
            data: publications,
            pagination: {
                page,
                limit,
                total,
                totalPages,
                hasNext,
                hasPrev
            }
        }, "Publications retrieved successfully");
    } catch (error) {
        console.error('Publications API error:', error);
        return serverErrorResponse(error);
    }
}
