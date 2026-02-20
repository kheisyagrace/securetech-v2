import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { successResponse, notFoundResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/categories/[slug]
export async function GET(
    request: NextRequest,
    context: { params: Promise<{ slug: string }> }
) {
    try {
        const { slug } = await context.params;

        // Get category details
        const catResult = await query(
            'SELECT * FROM categories WHERE slug = ? AND is_active = TRUE',
            [slug]
        );

        if (catResult.rows.length === 0) {
            return notFoundResponse("Category partner not found");
        }

        const category = catResult.rows[0];

        // Get related services (trainings/programs)
        const servicesResult = await query(
            `SELECT * FROM services WHERE category_id = ? AND is_active = TRUE ORDER BY display_order ASC, created_at DESC`,
            [category.id]
        );

        const parsedServices = servicesResult.rows.map((srv: any) => {
            let features = [];
            let curriculum = [];

            try { if (srv.features) features = typeof srv.features === 'string' ? JSON.parse(srv.features) : srv.features; } catch (e) { }
            try { if (srv.curriculum) curriculum = typeof srv.curriculum === 'string' ? JSON.parse(srv.curriculum) : srv.curriculum; } catch (e) { }

            return { ...srv, features, curriculum };
        });

        let experts = [];
        if (category.show_experts) {
            const expertsResult = await query(
                `SELECT * FROM service_experts WHERE category_id = ? ORDER BY created_at ASC`,
                [category.id]
            );
            experts = expertsResult.rows;
        }

        return successResponse({
            category,
            services: parsedServices,
            experts
        }, "Category details retrieved successfully");

    } catch (error) {
        console.error('Category By Slug API error:', error);
        return serverErrorResponse(error);
    }
}
