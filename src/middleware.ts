import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyTokenEdge } from "@/lib/auth-edge";

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Only run on /admin routes
    if (pathname.startsWith("/admin")) {
        const token = request.cookies.get("access_token")?.value;

        if (!token) {
            // No token, rewrite to 404 to hide the existence of the admin area or simply deny access
            // User requested "404"
            return NextResponse.rewrite(new URL("/404", request.url));
        }

        const user = await verifyTokenEdge(token);

        if (!user || user.role !== "admin") {
            // Not admin, rewrite to 404
            return NextResponse.rewrite(new URL("/404", request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/admin/:path*"],
};
