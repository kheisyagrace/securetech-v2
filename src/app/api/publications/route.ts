import { query } from "@/lib/db";
import { successResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/publications
export async function GET() {
    try {
        const result = await query('SELECT * FROM publications ORDER BY year DESC');
        return successResponse(result.rows, "Publications retrieved successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
