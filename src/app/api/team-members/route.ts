import { query } from "@/lib/db";
import { successResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/team-members
export async function GET() {
    try {
        const result = await query(
            'SELECT * FROM team_members WHERE is_active = $1 ORDER BY order_index ASC',
            [true]
        );
        return successResponse(result.rows, "Team members retrieved successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
