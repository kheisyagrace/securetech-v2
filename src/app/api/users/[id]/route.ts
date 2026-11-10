import { NextRequest } from "next/server";
import { query } from "@/lib/db";
import { verifyAuth, hashPassword } from "@/lib/auth";
import { successResponse, errorResponse, serverErrorResponse } from "@/lib/api-response";

// PUT: Update user
export async function PUT(
    request: NextRequest,
    context: { params: Promise<{ id: string }> } // Use Promise for params
) {
    try {
        const { id } = await context.params;
        const body = await request.json();
        const { name, email, role, password } = body;

        // Verify Authentication & Admin Role
        const auth = await verifyAuth(request);
        if (!auth.authenticated || !auth.user || auth.user.role !== 'admin') {
            return errorResponse("Unauthorized: Admin access required", 401);
        }

        if (!name || !email || !role) {
            return errorResponse("Name, email, and role are required");
        }

        // Prepare query components
        let sql = "UPDATE users SET name = ?, email = ?, role = ?";
        const params: any[] = [name, email, role];

        // If password is provided, hash it and add to update
        if (password && password.trim() !== "") {
            const hashedPassword = await hashPassword(password);
            sql += ", password = ?";
            params.push(hashedPassword);
        }

        sql += " WHERE id = ?";
        params.push(id);

        await query(sql, params);

        // Fetch updated user
        const result = await query("SELECT id, name, email, role, is_active, created_at FROM users WHERE id = ?", [id]);
        const updatedUser = result.rows[0];

        return successResponse(updatedUser, "User updated successfully");

    } catch (error) {
        return serverErrorResponse(error);
    }
}

// DELETE: Soft delete user
export async function DELETE(
    request: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await context.params;

        // Verify Authentication & Admin Role
        const auth = await verifyAuth(request);
        if (!auth.authenticated || !auth.user || auth.user.role !== 'admin') {
            return errorResponse("Unauthorized: Admin access required", 401);
        }

        // Soft delete
        await query("UPDATE users SET deleted_at = NOW() WHERE id = ?", [id]);

        return successResponse(null, "User deleted successfully");

    } catch (error) {
        return serverErrorResponse(error);
    }
}

export async function POST(
    request: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    const override = request.headers.get("x-http-method-override") || request.nextUrl.searchParams.get("_method");
    if (override?.toUpperCase() === "DELETE") {
        return DELETE(request, context);
    }
    return PUT(request, context);
}
