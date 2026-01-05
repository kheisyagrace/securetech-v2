import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { hashPassword } from "@/lib/auth";
import { successResponse, errorResponse, createdResponse, serverErrorResponse } from "@/lib/api-response";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { name, email, password, role } = body;

        // Validate required fields
        if (!name || !email || !password) {
            return errorResponse("Name, email, and password are required");
        }

        // Check if user exists
        const existing = await query('SELECT id FROM users WHERE email = $1', [email]);
        if (existing.rows.length > 0) {
            return errorResponse("Email already registered", 409);
        }

        // Hash password and create user
        const passwordHash = await hashPassword(password);

        const result = await query(
            `INSERT INTO users (name, email, password, role, created_at, updated_at)
            VALUES ($1, $2, $3, $4, NOW(), NOW())
            RETURNING id, name, email, role, created_at`,
            [name, email, passwordHash, role || "user"]
        );

        return createdResponse(result.rows[0], "User registered successfully");
    } catch (error) {
        return serverErrorResponse(error);
    }
}
