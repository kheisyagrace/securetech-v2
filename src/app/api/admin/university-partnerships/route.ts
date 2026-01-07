import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, createdResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// GET - Get all partnerships for admin
export async function GET(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const result = await query('SELECT * FROM university_partnerships ORDER BY created_at DESC');
        return successResponse(result.rows);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// POST - Create partnership
export async function POST(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const body = await request.json();

        // Default values
        const projectsCount = body.projects_count || 0;
        const isActive = body.is_active ?? true;
        const isFeatured = body.is_featured ?? false;

        await query(
            `INSERT INTO university_partnerships 
            (university_name, country, logo_url, description, collaboration_type, start_year, end_year, projects_count, is_active, is_featured, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
            [
                body.university_name || null,
                body.country || null,
                body.logo_url || null,
                body.description || null,
                body.collaboration_type || null,
                body.start_year || null,
                body.end_year || null,
                projectsCount,
                isActive,
                isFeatured
            ]
        );

        const newPartnershipResult = await query('SELECT * FROM university_partnerships WHERE id = LAST_INSERT_ID()');
        return createdResponse(newPartnershipResult.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}
