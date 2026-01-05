import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, notFoundResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// PUT /api/admin/publications/[id]
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await params;
        const pubId = parseInt(id);

        const check = await query('SELECT id FROM publications WHERE id = $1', [pubId]);
        if (check.rows.length === 0) return notFoundResponse("Publication not found");

        const body = await request.json();

        const result = await query(
            `UPDATE publications SET
            title = $1,
            authors = $2,
            publication_type = $3,
            year = $4,
            journal_name = $5,
            journal_url = $6,
            url = $7,
            description = $8,
            updated_at = NOW()
            WHERE id = $9
            RETURNING *`,
            [
                body.title,
                body.authors,
                body.publication_type,
                parseInt(body.year),
                body.journal_name,
                body.journal_url,
                body.url,
                body.description,
                pubId
            ]
        );

        return successResponse(result.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// DELETE /api/admin/publications/[id]
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await params;
        const pubId = parseInt(id);

        await query('DELETE FROM publications WHERE id = $1', [pubId]);

        return successResponse(null, "Publication deleted successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
