import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  try {
    // Await params since Next.js 16/15 requires route params to be awaited
    const resolvedParams = await params;
    const pathParts = resolvedParams.path;

    // Construct the absolute file path
    const filePath = path.join(process.cwd(), "public", "uploads", ...pathParts);

    // Prevent directory traversal attacks
    const relativePath = path.relative(path.join(process.cwd(), "public", "uploads"), filePath);
    if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
      return new NextResponse("Forbidden", { status: 403 });
    }

    try {
      // Check if file exists and get stats
      let stats;
      try {
        stats = await fs.stat(filePath);
      } catch {
        // Attempt to fetch from production as fallback
        try {
          const remoteUrl = `https://securetech.sgu.ac.id/uploads/${pathParts.join('/')}`;
          const remoteRes = await fetch(remoteUrl);
          if (remoteRes.ok) {
            const arrayBuffer = await remoteRes.arrayBuffer();
            const buffer = Buffer.from(arrayBuffer);
            await fs.mkdir(path.dirname(filePath), { recursive: true });
            await fs.writeFile(filePath, buffer);
            stats = await fs.stat(filePath);
          } else {
            return new NextResponse("Not Found", { status: 404 });
          }
        } catch {
          return new NextResponse("Not Found", { status: 404 });
        }
      }

      if (!stats || !stats.isFile()) {
        return new NextResponse("Not Found", { status: 404 });
      }

      // Read file content
      const fileBuffer = await fs.readFile(filePath);

      // Determine MIME type based on file extension
      const ext = path.extname(filePath).toLowerCase();
      let contentType = "application/octet-stream";

      if (ext === ".pdf") contentType = "application/pdf";
      else if (ext === ".bib") contentType = "application/x-bibtex";
      else if (ext === ".txt") contentType = "text/plain";
      else if (ext === ".png") contentType = "image/png";
      else if (ext === ".jpg" || ext === ".jpeg") contentType = "image/jpeg";
      else if (ext === ".svg") contentType = "image/svg+xml";
      else if (ext === ".webp") contentType = "image/webp";
      else if (ext === ".doc") contentType = "application/msword";
      else if (ext === ".docx") contentType = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
      else if (ext === ".html") contentType = "text/html";

      // Set headers
      const headers = new Headers();
      headers.set("Content-Type", contentType);
      headers.set("Content-Length", stats.size.toString());
      // Suggesting standard file download naming
      const filename = pathParts[pathParts.length - 1];
      headers.set("Content-Disposition", `inline; filename="${filename}"`);

      return new NextResponse(fileBuffer, {
        status: 200,
        headers,
      });
    } catch (err) {
      return new NextResponse("File Not Found", { status: 404 });
    }
  } catch (error) {
    console.error("Error serving uploaded file:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
