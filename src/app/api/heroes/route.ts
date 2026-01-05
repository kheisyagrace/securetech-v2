import { query } from "@/lib/db";
import { successResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/heroes
export async function GET() {
    try {
        const result = await query(
            'SELECT * FROM heroes WHERE is_active = $1 ORDER BY created_at DESC',
            [true]
        );
        return successResponse(result.rows, "Heroes retrieved successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
