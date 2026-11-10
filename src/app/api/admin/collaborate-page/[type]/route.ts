import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, notFoundResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// PUT - Update collaborate page section
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ type: string }> }
) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { type } = await params;

        const check = await query('SELECT id FROM collaborate_pages WHERE section_type = ?', [type]);
        if (check.rows.length === 0) return notFoundResponse("Section not found");

        const body = await request.json();

        await query(
            `UPDATE collaborate_pages SET
            title = ?,
            subtitle = ?,
            content = ?,
            image_url = ?,
            button_text = ?,
            button_link = ?,
            is_published = ?,
            updated_at = NOW()
            WHERE section_type = ?`,
            [
                body.title || null,
                body.subtitle || null,
                body.content || null,
                body.image_url || null,
                body.button_text || null,
                body.button_link || null,
                body.is_published ?? true,
                type
            ]
        );

        const updatedResult = await query('SELECT * FROM collaborate_pages WHERE section_type = ?', [type]);
        return successResponse(updatedResult.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

export async function POST(
    request: NextRequest,
    context: { params: Promise<{ type: string }> }
) {
    return PUT(request, context);
}
