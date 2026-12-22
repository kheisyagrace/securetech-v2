"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import { useState, useEffect } from "react";
import { User, LogOut, LayoutDashboard, ChevronDown, Menu } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/education", label: "Education" },
  { href: "/publications", label: "Publications" },
  { href: "/services", label: "Services" },
  { href: "/news", label: "News" },
  { href: "/collaborate", label: "Collaborate" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string; role: string } | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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



// di dalam fungsi komponen:
if (pathname?.startsWith("/beta")) return null;

  return (
    <div className="sticky top-0 z-50">
      <div className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white px-4 py-2.5 flex items-center justify-center text-sm font-medium shadow-sm flex-wrap">
        <div>
            <span className="mr-2">🎓</span>
            <span className="hidden sm:inline">Take your expertise to the next level. </span> 
            100% Scholarship available for Master in AI Cybersecurity! 
        </div>
        <Link 
            href="/education#ai-scholarship" 
            className="inline-flex items-center justify-center bg-white text-teal-700 px-3 py-1 rounded-full text-xs font-bold shadow hover:bg-teal-50 hover:text-teal-800 transition-colors ml-3"
        >
            Apply Now
        </Link>
      </div>
      <nav className="
        bg-white/80
        backdrop-blur-md
        supports-backdrop-filter:bg-white/50
        border-b border-slate-200
        shadow-sm
      ">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/securetech_logo.webp"
              alt="Secure Tech Logo"
              width={36}
              height={36}
              priority
            />
            <span className="text-xl font-serif font-normal">
              Secure Tech
            </span>
          </Link>

          <div className="flex items-center gap-8">
            {/* Mobile Menu Button */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <button
                  className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  aria-label="Toggle menu"
                >
                  <Menu size={24} />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                <SheetHeader>
                  <SheetTitle>Navigation</SheetTitle>
                </SheetHeader>
                <div className="mt-6 space-y-1">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`
                          block px-4 py-3 rounded-lg text-base font-medium transition-colors
                          ${isActive
                            ? "bg-gray-100 text-text-primary"
                            : "text-text-secondary hover:bg-gray-50"}
                        `}
                      >
                        {link.label}
                      </Link>
                    );
                  })}

                  {/* Mobile Auth Buttons */}
                  {!user && (
                    <div className="pt-4 mt-4 border-t border-gray-200 space-y-2">
                      <Link
                        href="/auth/login"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block w-full text-center rounded-lg px-4 py-3 text-base font-medium bg-white border border-gray-300 hover:bg-gray-50 transition"
                      >
                        Login
                      </Link>
                      <Link
                        href="/auth/register"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block w-full text-center rounded-lg px-4 py-3 text-base font-bold text-white bg-cyan-800 hover:bg-cyan-900 transition"
                      >
                        Register
                      </Link>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>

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
                      hidden md:block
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
                      hidden md:block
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
    </div>
  );
}
