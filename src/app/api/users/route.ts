import { query } from "@/lib/db";
import { successResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/users
export async function GET() {
    try {
        const result = await query(
            `SELECT id, name, email, role, created_at FROM users WHERE deleted_at IS NULL ORDER BY created_at DESC`
        );
        return successResponse(result.rows, "Users retrieved successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
