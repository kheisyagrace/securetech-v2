import { query } from "@/lib/db";
import { successResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/team-members
export async function GET() {
    try {
        const result = await query(
            'SELECT * FROM team_members WHERE is_active = ? ORDER BY order_index ASC',
            [true]
        );

        // Parse JSON fields
        const teamMembers = result.rows.map((member: any) => ({
            ...member,
            research_interests: member.research_interests ? JSON.parse(member.research_interests) : []
        }));

        return successResponse(teamMembers, "Team members retrieved successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
