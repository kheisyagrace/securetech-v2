import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { successResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/services
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const page = parseInt(searchParams.get("page") || "1");
        const limit = parseInt(searchParams.get("limit") || "100");
        const is_active = searchParams.get("is_active") !== "false";

        // Calculate offset
        const offset = (page - 1) * limit;

        // Base where clause
        let whereClause = "WHERE s.is_active = ?";
        let queryParams: any[] = [is_active];

        // Get total count
        const countResult = await query(`SELECT COUNT(*) as total FROM services s ${whereClause}`, queryParams);
        const total = countResult.rows[0]?.total || 0;

        // Get paginated results with category info
        const result = await query(
            `SELECT s.*, c.name as category_name, c.slug as category_slug 
             FROM services s 
             LEFT JOIN categories c ON s.category_id = c.id
             ${whereClause} 
             ORDER BY s.display_order ASC, s.created_at DESC 
             LIMIT ${offset}, ${limit}`,
            queryParams
        );

        // Parse JSON fields
        const services = result.rows.map((srv: any) => {
            let features = [];
            let curriculum = [];

            if (srv.features) {
                try {
                    features = Array.isArray(srv.features) ? srv.features : JSON.parse(srv.features);
                    features = Array.isArray(features) ? features : [];
                } catch (e) { features = []; }
            }
            if (srv.curriculum) {
                try {
                    curriculum = Array.isArray(srv.curriculum) ? srv.curriculum : JSON.parse(srv.curriculum);
                    curriculum = Array.isArray(curriculum) ? curriculum : [];
                } catch (e) { curriculum = []; }
            }

            return {
                ...srv,
                features,
                curriculum
            };
        });

        const totalPages = Math.ceil(total / limit);
        const hasNext = page < totalPages;
        const hasPrev = page > 1;

        return successResponse({
            data: services,
            pagination: {
                page,
                limit,
                total,
                totalPages,
                hasNext,
                hasPrev
            }
        }, "Services retrieved successfully");
    } catch (error) {
        console.error('Services API error:', error);
        return serverErrorResponse(error);
    }
}
