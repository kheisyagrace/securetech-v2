import { query } from "@/lib/db";
import { successResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/announcements - Public: get currently active announcements
export async function GET() {
    try {
        const result = await query(
            `SELECT * FROM announcements 
             WHERE is_active = true 
               AND start_date <= NOW() 
               AND end_date >= NOW() 
             ORDER BY created_at DESC`
        );
        return successResponse(result.rows, "Announcements retrieved successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
