import { query } from "@/lib/db";
import { successResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/publications
export async function GET() {
    try {
        const result = await query('SELECT * FROM publications ORDER BY year DESC');

        // Parse JSON fields - handle both string and already-parsed JSON
        const publications = result.rows.map((pub: any) => {
            let authors = [];
            if (pub.authors) {
                if (typeof pub.authors === 'string') {
                    try {
                        authors = JSON.parse(pub.authors);
                    } catch (e) {
                        console.error('Failed to parse authors:', pub.authors);
                        authors = [];
                    }
                } else if (Array.isArray(pub.authors)) {
                    authors = pub.authors;
                }
            }

            return {
                ...pub,
                authors
            };
        });

        return successResponse(publications, "Publications retrieved successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
