"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Globe,
    Newspaper,
    FlaskConical,
    Users,
    FileText,
    UserCog,
    Handshake,
    Megaphone,
    LogOut,
    Briefcase,
    GraduationCap,
    Tags,
} from "lucide-react";

const menuItems = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/hero", label: "Hero & Mission", icon: Globe },
    { href: "/admin/news", label: "News & Events", icon: Newspaper },
    { href: "/admin/announcements", label: "Announcements", icon: Megaphone },
    { href: "/admin/research-themes", label: "Research Themes", icon: FlaskConical },
    { href: "/admin/team", label: "Team & Leadership", icon: Users },
    { href: "/admin/publications", label: "Publications", icon: FileText },
    { href: "/admin/categories", label: "Service Categories", icon: Tags },
    { href: "/admin/services", label: "Services", icon: Briefcase },
    { href: "/admin/service-experts", label: "Service Experts", icon: UserCog },
    { href: "/admin/education", label: "Education & Training", icon: GraduationCap },
    { href: "/admin/collaborate", label: "Collaborate Page", icon: Handshake },
    { href: "/admin/users", label: "User Management", icon: UserCog },
];

export default function AdminSidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = () => {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        localStorage.removeItem("user");
        window.dispatchEvent(new Event("auth-change"));
        router.push("/");
    };

    return (
        <aside className="w-64 bg-surface border-r border-border h-screen sticky top-0 flex flex-col">
            <div className="p-6 border-b border-border">
                <h2 className="font-serif text-xl">Admin Portal</h2>
            </div>

            <nav className="flex-1 overflow-y-auto p-4 space-y-1">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-gray-100 ${isActive
                                ? "bg-white shadow-sm text-text-primary!"
                                : "text-text-secondary hover:text-text-primary!"
                                }`}
                        >
                            <Icon className="w-4 h-4" />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-border">
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-md w-full transition-colors"
                >
                    <LogOut className="w-4 h-4" />
                    Logout
                </button>
            </div>
        </aside>
    );
}
