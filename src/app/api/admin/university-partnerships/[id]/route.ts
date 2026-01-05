import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, notFoundResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// PUT - Update partnership
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await params;
        const partnershipId = parseInt(id);

        const check = await query('SELECT id FROM university_partnerships WHERE id = $1', [partnershipId]);
        if (check.rows.length === 0) return notFoundResponse("Partnership not found");

        const body = await request.json();

        const result = await query(
            `UPDATE university_partnerships SET
            university_name = $1,
            country = $2,
            logo_url = $3,
            description = $4,
            collaboration_type = $5,
            start_year = $6,
            end_year = $7,
            projects_count = $8,
            is_active = $9,
            is_featured = $10,
            updated_at = NOW()
            WHERE id = $11
            RETURNING *`,
            [
                body.university_name,
                body.country,
                body.logo_url,
                body.description,
                body.collaboration_type,
                body.start_year,
                body.end_year,
                body.projects_count,
                body.is_active,
                body.is_featured,
                partnershipId
            ]
        );

        return successResponse(result.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// DELETE - Delete partnership
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await params;
        const partnershipId = parseInt(id);

        await query('DELETE FROM university_partnerships WHERE id = $1', [partnershipId]);

        return successResponse(null, "Partnership deleted successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
