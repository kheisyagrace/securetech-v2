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
            `SELECT * FROM publications ORDER BY year DESC LIMIT ${offset}, ${limit}`
        );

        // Parse JSON fields - MariaDB JSON type returns objects, not strings
        const publications = result.rows.map((pub: any) => {
            // Ensure authors is always an array
            let authors = [];

            if (pub.authors) {
                // If it's already an array (MariaDB JSON type auto-parses)
                if (Array.isArray(pub.authors)) {
                    authors = pub.authors;
                }
                // If it's a string (shouldn't happen with JSON type, but handle it)
                else if (typeof pub.authors === 'string') {
                    try {
                        const parsed = JSON.parse(pub.authors);
                        authors = Array.isArray(parsed) ? parsed : [];
                    } catch (e) {
                        console.error('Failed to parse authors:', pub.authors, e);
                        authors = [];
                    }
                }
                // If it's an object (shouldn't happen, but handle it)
                else if (typeof pub.authors === 'object') {
                    // Convert object to array if needed
                    authors = Object.values(pub.authors);
                }
            }

            return {
                ...pub,
                authors: Array.isArray(authors) ? authors : []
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
