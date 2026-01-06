import { query } from "@/lib/db";
import { successResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/publications
export async function GET() {
    try {
        const result = await query('SELECT * FROM publications ORDER BY year DESC');

        // Parse JSON fields
        const publications = result.rows.map((pub: any) => ({
            ...pub,
            authors: pub.authors ? JSON.parse(pub.authors) : []
        }));

        return successResponse(publications, "Publications retrieved successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
