import { query } from "@/lib/db";
import { successResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/team-members
export async function GET() {
    try {
        const result = await query(
            'SELECT * FROM team_members WHERE is_active = ? ORDER BY order_index ASC',
            [true]
        );

        // Parse JSON fields - handle both string and already-parsed JSON
        const teamMembers = result.rows.map((member: any) => {
            let research_interests = [];
            if (member.research_interests) {
                if (typeof member.research_interests === 'string') {
                    try {
                        research_interests = JSON.parse(member.research_interests);
                    } catch (e) {
                        console.error('Failed to parse research_interests:', member.research_interests);
                        research_interests = [];
                    }
                } else if (Array.isArray(member.research_interests)) {
                    research_interests = member.research_interests;
                }
            }

            return {
                ...member,
                research_interests
            };
        });

        return successResponse(teamMembers, "Team members retrieved successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
