import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, createdResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/admin/team-members
export async function GET(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const result = await query('SELECT * FROM team_members ORDER BY order_index ASC');
        return successResponse(result.rows);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// POST /api/admin/team-members
export async function POST(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const body = await request.json();

        const isActive = body.is_active ?? true;
        const researchInterests = body.research_interests || [];
        const orderIndex = body.order_index || 0;

        const result = await query(
            `INSERT INTO team_members 
            (full_name, title, role, bio, photo_url, email, phone, research_interests, order_index, is_active, created_at, updated_at)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, NOW(), NOW())
            RETURNING *`,
            [
                body.full_name,
                body.title,
                body.role,
                body.bio,
                body.photo_url,
                body.email,
                body.phone,
                researchInterests,
                orderIndex,
                isActive
            ]
        );

        return createdResponse(result.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}
