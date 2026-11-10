import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { NextRequest } from "next/server";

const JWT_SECRET = process.env.JWT_SECRET || "your-super-secret-key-change-in-production";
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || "your-refresh-secret-key-change-in-production";

export interface JWTPayload {
    userId: number;
    email: string;
    role: string;
}

// Password hashing
export async function hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
}

// JWT tokens
export function generateAccessToken(payload: JWTPayload): string {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: "24h" });
}

export function generateRefreshToken(payload: JWTPayload): string {
    return jwt.sign(payload, JWT_REFRESH_SECRET, { expiresIn: "7d" });
}

export function verifyAccessToken(token: string): JWTPayload | null {
    try {
        return jwt.verify(token, JWT_SECRET) as JWTPayload;
    } catch {
        return null;
    }
}

export function verifyRefreshToken(token: string): JWTPayload | null {
    try {
        return jwt.verify(token, JWT_REFRESH_SECRET) as JWTPayload;
    } catch {
        return null;
    }
}

// Get user from request
export function getUserFromRequest(request: NextRequest): JWTPayload | null {
    const authHeader = request.headers.get("authorization");
    let token: string | undefined;

    if (authHeader && authHeader.startsWith("Bearer ")) {
        token = authHeader.substring(7);
    } else {
        token = request.cookies.get("access_token")?.value;
    }

    if (!token) {
        return null;
    }
    return verifyAccessToken(token);
}

// Check if user is admin
export function isAdmin(user: JWTPayload | null): boolean {
    return user?.role === "admin";
}

// Auth middleware helper
export function requireAuth(request: NextRequest): JWTPayload {
    const user = getUserFromRequest(request);
    if (!user) {
        throw new Error("Unauthorized");
    }
    return user;
}

export function requireAdmin(request: NextRequest): JWTPayload {
    const user = requireAuth(request);
    if (user.role !== "admin") {
        throw new Error("Forbidden");
    }
    return user;
}

// Verify authentication for API routes
export async function verifyAuth(request: NextRequest) {
    try {
        const token = request.headers.get('authorization')?.replace('Bearer ', '');
        const cookieToken = request.cookies.get('access_token')?.value;
        const authToken = token || cookieToken;

        if (!authToken) {
            return { authenticated: false, user: null };
        }

        const payload = verifyAccessToken(authToken);
        if (!payload) {
            return { authenticated: false, user: null };
        }

        return { authenticated: true, user: payload };
    } catch (error) {
        console.error('Auth verification error:', error);
        return { authenticated: false, user: null };
    }
}
