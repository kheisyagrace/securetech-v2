import { NextResponse } from "next/server";

export function successResponse<T>(data: T, message = "Success", status = 200) {
    return NextResponse.json({ success: true, data, message }, { status });
}

export function errorResponse(error: string, status = 400) {
    return NextResponse.json({ success: false, error }, { status });
}

export function createdResponse<T>(data: T, message = "Created successfully") {
    return successResponse(data, message, 201);
}

export function notFoundResponse(message = "Not found") {
    return errorResponse(message, 404);
}

export function unauthorizedResponse(message = "Unauthorized") {
    return errorResponse(message, 401);
}

export function forbiddenResponse(message = "Forbidden") {
    return errorResponse(message, 403);
}

export function serverErrorResponse(error: unknown) {
    console.error("Server error:", error);
    const message = error instanceof Error ? error.message : "Internal server error";
    return errorResponse(message, 500);
}
