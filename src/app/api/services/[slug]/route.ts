import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { successResponse, notFoundResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/services/[slug]
export async function GET(
    request: NextRequest,
    context: { params: Promise<{ slug: string }> }
) {
    try {
        const { slug } = await context.params;

        const result = await query(
            `SELECT s.*, c.name as category_name, c.slug as category_slug, c.logo_url as category_logo
             FROM services s 
             LEFT JOIN categories c ON s.category_id = c.id
             WHERE s.slug = ? AND s.is_active = TRUE`,
            [slug]
        );

        if (result.rows.length === 0) {
            return notFoundResponse("Service/Training not found");
        }

        const srv = result.rows[0];

        // Parse JSON fields
        let features = [];
        let curriculum = [];

        try { if (srv.features) features = typeof srv.features === 'string' ? JSON.parse(srv.features) : srv.features; } catch (e) { }
        try { if (srv.curriculum) curriculum = typeof srv.curriculum === 'string' ? JSON.parse(srv.curriculum) : srv.curriculum; } catch (e) { }

        const serviceData = { ...srv, features, curriculum };

        return successResponse(serviceData, "Service retrieved successfully");
    } catch (error) {
        console.error('Service By Slug API error:', error);
        return serverErrorResponse(error);
    }
}
