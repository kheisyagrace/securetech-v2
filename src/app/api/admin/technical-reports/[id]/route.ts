import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, notFoundResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// PUT /api/admin/technical-reports/[id]
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await params;
        const reportId = parseInt(id);

        const check = await query('SELECT id FROM technical_reports WHERE id = ?', [reportId]);
        if (check.rows.length === 0) return notFoundResponse("Technical report not found");

        const body = await request.json();

        await query(
            `UPDATE technical_reports SET
            title = ?, authors = ?, year = ?, abstract = ?,
            report_number = ?, institution = ?, url = ?,
            pdf_path = ?, description = ?, updated_at = NOW()
            WHERE id = ?`,
            [
                body.title,
                JSON.stringify(body.authors || []),
                parseInt(body.year),
                body.abstract || null,
                body.report_number || null,
                body.institution || null,
                body.url || null,
                body.pdf_path || null,
                body.description || null,
                reportId,
            ]
        );

        const updatedResult = await query('SELECT * FROM technical_reports WHERE id = ?', [reportId]);
        return successResponse(updatedResult.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// DELETE /api/admin/technical-reports/[id]
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { id } = await params;
        const reportId = parseInt(id);

        await query('DELETE FROM technical_reports WHERE id = ?', [reportId]);
        return successResponse(null, "Technical report deleted successfully");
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
