import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, createdResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// GET - Get all partners for admin (optional ?type=government / ?type=industry)
export async function GET(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const { searchParams } = new URL(request.url);
        const type = searchParams.get('type');

        let queryText = 'SELECT * FROM partners';
        const params: any[] = [];

        if (type) {
            queryText += ' WHERE partner_type = ?';
            params.push(type);
        }

        queryText += ' ORDER BY order_index ASC, id ASC';

        const result = await query(queryText, params);
        return successResponse(result.rows);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// POST - Create new partner
export async function POST(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const body = await request.json();
        const isActive = body.is_active ?? true;
        const orderIndex = body.order_index ?? 0;

        const insertResult = await query(
            `INSERT INTO partners 
            (name, partner_type, logo_url, website_url, description, testimonial, is_active, order_index, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
            [
                body.name || null,
                body.partner_type || 'industry',
                body.logo_url || null,
                body.website_url || null,
                body.description || null,
                body.testimonial || null,
                isActive,
                orderIndex
            ]
        );

        return createdResponse(insertResult.rows, "Partner created successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}

