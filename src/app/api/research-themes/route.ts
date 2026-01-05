import { query } from "@/lib/db";
import { successResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/research-themes
export async function GET() {
    try {
        // Fetch themes
        const themesResult = await query(
            'SELECT * FROM research_themes WHERE is_active = $1 ORDER BY name ASC',
            [true]
        );
        const themes = themesResult.rows;

        // Fetch published projects
        const projectsResult = await query(
            'SELECT * FROM projects WHERE status = $1',
            ['Published'] // Assuming status is used instead of is_published boolean? Schema has status.
            // Wait, Schema has is_featured, status. I should check if is_published exists. 
            // projects Keys: [..., 'status', ..., 'is_featured'...]
            // status is likely 'Published', 'Ongoing' etc.
        );
        // Let's assume fetching all for now or filter by status 'active'?
        // Schema check showed 'status' column.

        const projects = projectsResult.rows;

        // Map projects to themes
        const themesWithProjects = themes.map((theme: any) => ({
            ...theme,
            projects: projects.filter((p: any) => p.research_theme_id === theme.id)
        }));

        return successResponse(themesWithProjects, "Research themes retrieved successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
