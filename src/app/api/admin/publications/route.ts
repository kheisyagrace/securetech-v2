import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, createdResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// GET /api/admin/publications
export async function GET(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        // Allow users to view? Usually admin only for management.
        if (user.role !== "admin") return forbiddenResponse();

        const result = await query('SELECT * FROM publications ORDER BY year DESC, date DESC');
        return successResponse(result.rows);
    } catch (error) {
        return serverErrorResponse(error);
    }
}

// POST /api/admin/publications
export async function POST(request: NextRequest) {
    try {
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const body = await request.json();

        // Simple validation
        if (!body.title || !body.year) {
            return serverErrorResponse(new Error("Title and Year are required"));
        }

        const authors = body.authors || [];
        const pubType = body.publication_type || "paper";
        const year = parseInt(body.year);
        const tags = Array.isArray(body.tags) ? body.tags : [];
        const pubDate = body.date || null;

        await query(
            `INSERT INTO publications
            (title, authors, publication_type, date, year, journal_name, journal_url, url, description, tags, pdf_path, bibtex_path, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
            [
                body.title,
                JSON.stringify(authors),
                pubType,
                pubDate,
                year,
                body.journal_name,
                body.journal_url,
                body.url,
                body.description,
                JSON.stringify(tags),
                body.pdf_path || null,
                body.bibtex_path || null
            ]
        );

        const newPubResult = await query('SELECT * FROM publications WHERE id = LAST_INSERT_ID()');
        return createdResponse(newPubResult.rows[0]);
    } catch (error) {
        return serverErrorResponse(error);
    }
}
