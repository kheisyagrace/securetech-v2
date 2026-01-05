"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useState, useEffect } from "react";
import { User, LogOut, LayoutDashboard, ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/publications", label: "Publications" },
  { href: "/news", label: "News" },
  { href: "/collaborate", label: "Collaborate" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string; role: string } | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const savedUser = localStorage.getItem("user");
      const token = localStorage.getItem("access_token");

      if (savedUser && token) {
        try {
          setUser(JSON.parse(savedUser));
        } catch (e) {
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    checkAuth();

    // Listen for auth changes and navigation
    window.addEventListener("auth-change", checkAuth);
    window.addEventListener("storage", checkAuth);

    return () => {
      window.removeEventListener("auth-change", checkAuth);
      window.removeEventListener("storage", checkAuth);
    };
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user");
    setUser(null);
    setIsDropdownOpen(false);
    window.dispatchEvent(new Event("auth-change"));
    router.push("/");
  };

  return (
    <nav className="
      sticky top-0 z-50
      bg-white/70
      backdrop-blur-md
      supports-backdrop-filter:bg-white/50
      border-b border-white/20
      shadow-sm
    ">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-xl font-serif font-normal">
            Secure Tech
          </Link>

          <div className="flex items-center gap-8">
            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`
                      text-sm font-medium transition-colors relative
                      ${isActive
                        ? "text-text-primary hover:text-gray-400!"
                        : "text-text-secondary hover:text-gray-400!"}
                    `}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute -bottom-4 left-0 right-0 h-px bg-text-primary" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Auth or User Profile */}
            <div className="flex items-center gap-3">
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="
                      flex items-center gap-2 rounded-full px-3 py-1.5
                      bg-white/70 border border-gray-200
                      hover:bg-gray-50 transition-colors
                    "
                  >
                    <div className="w-6 h-6 rounded-full bg-cyan-800 flex items-center justify-center text-white">
                      <User size={14} />
                    </div>
                    <span className="text-sm font-medium text-gray-700 hidden sm:inline-block">
                      {user.name}
                    </span>
                    <ChevronDown size={14} className={`text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isDropdownOpen && (
                    <div className="
                      absolute right-0 mt-2 w-48 rounded-lg bg-white border border-gray-100
                      shadow-xl py-1 z-[60] overflow-hidden
                    ">
                      <div className="px-4 py-2 border-b border-gray-50 mb-1">
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Account</p>
                      </div>

                      <Link
                        href="/admin"
                        onClick={() => setIsDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 text-black!"
                      >
                        <LayoutDashboard size={16} className="text-gray-400" />
                        Admin Dashboard
                      </Link>

                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors mt-1"
                      >
                        <LogOut size={16} />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <Link
                    href="/auth/login"
                    className="
                      rounded-md px-4 py-2 text-sm font-medium
                      hover:text-gray-400!
                      bg-white/70 backdrop-blur
                      border border-white/30
                      hover:bg-white/90
                      transition
                    "
                  >
                    Login
                  </Link>

                  <Link
                    href="/auth/register"
                    className="
                      rounded-md px-4 py-2 text-sm font-bold text-white!
                      bg-cyan-800/90
                      hover:bg-cyan-800
                      transition
                    "
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
