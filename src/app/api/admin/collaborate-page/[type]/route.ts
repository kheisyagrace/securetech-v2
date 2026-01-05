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

        const check = await query('SELECT id FROM collaborate_pages WHERE section_type = $1', [type]);
        if (check.rows.length === 0) return notFoundResponse("Section not found");

        const body = await request.json();

        const result = await query(
            `UPDATE collaborate_pages SET
            title = $1,
            subtitle = $2,
            content = $3,
            image_url = $4,
            button_text = $5,
            button_link = $6,
            is_published = $7,
            updated_at = NOW()
            WHERE section_type = $8
            RETURNING *`,
            [
                body.title,
                body.subtitle,
                body.content,
                body.image_url,
                body.button_text,
                body.button_link,
                body.is_published,
                type
            ]
        );

        return successResponse(result.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}
