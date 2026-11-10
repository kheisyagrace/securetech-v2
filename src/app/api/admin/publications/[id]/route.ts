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

        const check = await query('SELECT id FROM publications WHERE id = ?', [pubId]);
        if (check.rows.length === 0) return notFoundResponse("Publication not found");

        const body = await request.json();

        await query(
            `UPDATE publications SET
            title = ?,
            authors = ?,
            publication_type = ?,
            date = ?,
            year = ?,
            journal_name = ?,
            journal_url = ?,
            url = ?,
            description = ?,
            tags = ?,
            pdf_path = ?,
            bibtex_path = ?,
            updated_at = NOW()
            WHERE id = ?`,
            [
                body.title,
                JSON.stringify(body.authors), // MySQL doesn't support array types directly, usage JSON
                body.publication_type,
                body.date || null,
                parseInt(body.year),
                body.journal_name,
                body.journal_url,
                body.url,
                body.description,
                JSON.stringify(Array.isArray(body.tags) ? body.tags : []),
                body.pdf_path || null,
                body.bibtex_path || null,
                pubId
            ]
        );

        const updatedResult = await query('SELECT * FROM publications WHERE id = ?', [pubId]);

        return successResponse(updatedResult.rows[0]);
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

        await query('DELETE FROM publications WHERE id = ?', [pubId]);

        return successResponse(null, "Publication deleted successfully");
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
