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

        const check = await query('SELECT id FROM university_partnerships WHERE id = ?', [partnershipId]);
        if (check.rows.length === 0) return notFoundResponse("Partnership not found");

        const body = await request.json();

        await query(
            `UPDATE university_partnerships SET
            university_name = ?,
            country = ?,
            logo_url = ?,
            description = ?,
            collaboration_type = ?,
            start_year = ?,
            end_year = ?,
            projects_count = ?,
            is_active = ?,
            is_featured = ?,
            updated_at = NOW()
            WHERE id = ?`,
            [
                body.university_name || null,
                body.country || null,
                body.logo_url || null,
                body.description || null,
                body.collaboration_type || null,
                body.start_year || null,
                body.end_year || null,
                body.projects_count || null,
                body.is_active ?? false,
                body.is_featured ?? false,
                partnershipId
            ]
        );

        const updatedResult = await query('SELECT * FROM university_partnerships WHERE id = ?', [partnershipId]);

        return successResponse(updatedResult.rows[0]);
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

        await query('DELETE FROM university_partnerships WHERE id = ?', [partnershipId]);

        return successResponse(null, "Partnership deleted successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}

export async function POST(
    request: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    const override = request.headers.get("x-http-method-override") || request.nextUrl.searchParams.get("_method");
    if (override?.toUpperCase() === "DELETE") {
        return DELETE(request, context);
    }
    return PUT(request, context);
}
