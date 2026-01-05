import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { createdResponse, errorResponse, serverErrorResponse } from "@/lib/api-response";

// POST /api/collaboration-request
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { name, email, organization, position, research_area, proposal_summary } = body;

        if (!name || !email) {
            return errorResponse("Name and email are required");
        }

        const result = await query(
            `INSERT INTO collaboration_requests 
            (name, email, organization, position, research_area, proposal_summary, status)
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING *`,
            [name, email, organization, position, research_area, proposal_summary, "pending"]
        );

        return createdResponse(result.rows[0], "Request submitted successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
