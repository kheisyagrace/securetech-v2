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

        await query(
            `INSERT INTO collaboration_requests 
            (name, email, organization, position, research_area, proposal_summary, status)
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [name, email, organization, position, research_area, proposal_summary, "pending"]
        );

        const newRequestResult = await query('SELECT * FROM collaboration_requests WHERE id = LAST_INSERT_ID()');
        return createdResponse(newRequestResult.rows[0], "Request submitted successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
