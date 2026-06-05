import { NextRequest } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { getUserFromRequest } from "@/lib/auth";
import { successResponse, unauthorizedResponse, forbiddenResponse, serverErrorResponse } from "@/lib/api-response";

// POST /api/admin/upload - Upload files
export async function POST(request: NextRequest) {
    try {
        // Check authentication
        const user = getUserFromRequest(request);
        if (!user) return unauthorizedResponse();
        if (user.role !== "admin") return forbiddenResponse();

        const formData = await request.formData();
        const file = formData.get("file") as File;

        if (!file) {
            return Response.json(
                { success: false, error: "No file provided" },
                { status: 400 }
            );
        }

        // Validate file type and extension
        const originalName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
        const ext = path.extname(originalName).toLowerCase();
        
        const allowedExtensions = [".jpg", ".jpeg", ".png", ".svg", ".webp", ".pdf", ".bib", ".txt", ".doc", ".docx"];
        const allowedTypes = [
            "image/jpeg", "image/jpg", "image/png", "image/svg+xml", "image/webp",
            "application/pdf", 
            "text/plain", "application/x-bibtex", "application/octet-stream",
            "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        ];

        if (!allowedTypes.includes(file.type) && !allowedExtensions.includes(ext)) {
            return Response.json(
                { success: false, error: "Invalid file type. Only images and documents (PDF, BibTeX, Word, Text) are allowed." },
                { status: 400 }
            );
        }

        // Validate file size (5MB max)
        const maxSize = 5 * 1024 * 1024; // 5MB
        if (file.size > maxSize) {
            return Response.json(
                { success: false, error: "File too large. Maximum size is 5MB." },
                { status: 400 }
            );
        }

        // Generate unique filename
        const timestamp = Date.now();
        const filename = `${timestamp}_${originalName}`;

        // Determine upload directory based on form data type
        const uploadType = formData.get("type") as string || "partnerships";
        const uploadDir = path.join(process.cwd(), "public", "uploads", uploadType);

        // Create directory if it doesn't exist
        await mkdir(uploadDir, { recursive: true });

        // Convert file to buffer and save
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const filepath = path.join(uploadDir, filename);

        await writeFile(filepath, buffer);

        // Return the URL path (relative to public directory)
        const url = `/uploads/${uploadType}/${filename}`;

        return successResponse({ url }, "File uploaded successfully");
    } catch (error) {
        console.error("Upload error:", error);
        return serverErrorResponse(error);
    }
}
