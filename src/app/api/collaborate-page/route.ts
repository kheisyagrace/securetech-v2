import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { successResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/collaborate-page
export async function GET() {
    try {
        const result = await query(
            'SELECT * FROM collaborate_pages ORDER BY order_index ASC'
        );

        // Map snake_case database columns to camelCase for frontend consistency if needed,
        // OR update frontend interfaces.
        // For now, let's stick to returning what the DB gives and we might need to adjust frontend types 
        // if Prisma was automatically doing camelCase mapping.
        // Prisma models mapped `section_type` to `sectionType`. 
        // Let's do a quick mapping to maintain compatibility with frontend interfaces if possible,
        // or just return rows.
        // Looking at frontend: `interface CollaborateSection { id, section_type, title ... }`
        // The DB columns are likely snake_case (created by Prisma).
        // Let's check schema.prisma mapping: 
        // sectionType String @map("section_type")
        // So DB has `section_type`. Frontend interface has `section_type`. 
        // Prisma WAS mapping `section_type` (db) -> `sectionType` (js).
        // Wait, the frontend interface `CollaborateSection` in `page.tsx` has `section_type`.
        // So actually returning snake_case from DB is BETTER for the frontend interface I saw earlier!

        return successResponse(result.rows, "Sections retrieved successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
