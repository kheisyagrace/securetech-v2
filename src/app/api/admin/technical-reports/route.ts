import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, createdResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/admin/technical-reports
export async function GET(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const result = await query('SELECT * FROM technical_reports ORDER BY year DESC');
        return successResponse(result.rows);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// POST /api/admin/technical-reports
export async function POST(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const body = await request.json();

        if (!body.title || !body.year) {
            return serverErrorResponse(new Error("Title and Year are required"));
        }

        await query(
            `INSERT INTO technical_reports
            (title, authors, year, abstract, report_number, institution, url, pdf_path, description, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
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
            ]
        );

        const newResult = await query('SELECT * FROM technical_reports WHERE id = LAST_INSERT_ID()');
        return createdResponse(newResult.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}
