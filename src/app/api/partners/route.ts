import { query } from "@/lib/db";
import { successResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/partners
export async function GET() {
    try {
        const result = await query(
            'SELECT * FROM partners WHERE is_active = $1 ORDER BY name ASC',
            [true]
        );
        return successResponse(result.rows, "Partners retrieved successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
