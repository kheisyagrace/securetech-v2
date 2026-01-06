import { query } from "@/lib/db";
import { successResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/publications
export async function GET() {
    try {
        const result = await query('SELECT * FROM publications ORDER BY year DESC');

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

        return successResponse(publications, "Publications retrieved successfully");
    } catch (error) {
        console.error('Publications API error:', error);
        return serverErrorResponse(error);
    }
}
