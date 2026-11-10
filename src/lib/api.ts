// Client-side API utility with auto token refresh
// Uses same-origin API routes (no external backend URL needed)

interface ApiResponse<T = unknown> {
    success: boolean;
    data?: T;
    message?: string;
    error?: string;
}

async function handleTokenRefresh(): Promise<boolean> {
    const refreshToken = localStorage.getItem("refresh_token");
    if (!refreshToken) return false;

    try {
        const response = await fetch("/api/auth/refresh", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ refresh_token: refreshToken }),
        });

        if (!response.ok) return false;

        const data = await response.json();
        if (data.success && data.data) {
            localStorage.setItem("access_token", data.data.access_token);
            localStorage.setItem("refresh_token", data.data.refresh_token);
            return true;
        }
        return false;
    } catch {
        return false;
    }
}

export async function authFetch<T = unknown>(
    endpoint: string,
    options: RequestInit = {}
): Promise<ApiResponse<T>> {
    const token = localStorage.getItem("access_token");

    const headers: Record<string, string> = {
        ...((options.headers as Record<string, string>) || {}),
    };

    // Only set Content-Type if not already set and body is not FormData
    if (!headers["Content-Type"] && !(options.body instanceof FormData)) {
        headers["Content-Type"] = "application/json";
    }

    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    // Use relative URL (same origin)
    const url = endpoint.startsWith("/api") ? endpoint : `/api${endpoint}`;

    try {
        let response = await fetch(url, {
            ...options,
            headers,
        });

        // If 401, try to refresh token
        if (response.status === 401) {
            const refreshed = await handleTokenRefresh();
            if (refreshed) {
                // Retry with new token
                const newToken = localStorage.getItem("access_token");
                headers["Authorization"] = `Bearer ${newToken}`;
                response = await fetch(url, { ...options, headers });
            } else {
                // Refresh failed, clear tokens
                localStorage.removeItem("access_token");
                localStorage.removeItem("refresh_token");
                localStorage.removeItem("user");
                window.dispatchEvent(new Event("auth-change"));
            }
        }

        // Try to parse JSON safely; if body is empty or not JSON, return raw response
        let data: any;
        try {
            // Only attempt to parse if Content-Type is JSON
            const contentType = response.headers.get('content-type') || '';
            if (contentType.includes('application/json')) {
                data = await response.json();
            } else {
                data = null;
            }
        } catch {
            data = null;
        }
        return data as ApiResponse<T>;
    } catch (error) {
        return {
            success: false,
            error: error instanceof Error ? error.message : "Network error",
        };
    }
}


function appendMethodParam(endpoint: string, method: string): string {
    const separator = endpoint.includes("?") ? "&" : "?";
    return `${endpoint}${separator}_method=${method}`;
}

// Shorthand methods
const api = {
    get: <T = unknown>(endpoint: string) => authFetch<T>(endpoint, { method: "GET" }),
    post: <T = unknown>(endpoint: string, body: unknown) =>
        authFetch<T>(endpoint, {
            method: "POST",
            body: JSON.stringify(body),
        }),
    postForm: <T = unknown>(endpoint: string, formData: FormData) =>
        authFetch<T>(endpoint, {
            method: "POST",
            body: formData,
            // Let browser set appropriate multipart headers
            headers: {},
        }),
    put: <T = unknown>(endpoint: string, body: unknown) =>
        authFetch<T>(appendMethodParam(endpoint, "PUT"), {
            method: "POST",
            headers: {
                "X-HTTP-Method-Override": "PUT",
            },
            body: JSON.stringify(body),
        }),
    delete: <T = unknown>(endpoint: string) =>
        authFetch<T>(appendMethodParam(endpoint, "DELETE"), {
            method: "POST",
            headers: {
                "X-HTTP-Method-Override": "DELETE",
            },
        }),
};

export default api;
