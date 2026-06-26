"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Compass,
  TrendingUp,
  Globe,
  Plus,
  User,
  Sparkles,
  LogOut,
  LogIn,
} from "lucide-react";

interface NavbarProps {
  isLoggedIn?: boolean;
  userName?: string;
}

export default function Navbar({ isLoggedIn = false, userName }: NavbarProps) {
  const pathname = usePathname();

  const navLinks = [
    { href: "/feed", label: "Feed", icon: Compass },
    { href: "/map", label: "Map", icon: Globe },
    { href: "/trending", label: "Trending", icon: TrendingUp },
    { href: "/profile", label: "Profile", icon: User },
  ];

  return (
    <>
      {/* Top Navbar */}
      <nav className="navbar" id="main-navbar">
        <div className="navbar-content">
          <Link href="/" className="navbar-logo" id="navbar-logo">
            <span className="navbar-logo-icon">✨</span>
            Animo
          </Link>

          <div className="navbar-nav" id="navbar-nav">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`navbar-link ${pathname === link.href ? "active" : ""}`}
                id={`nav-${link.label.toLowerCase()}`}
              >
                <link.icon size={18} />
                {link.label}
              </Link>
            ))}

            {isLoggedIn ? (
              <>
                <Link href="/post" className="btn btn-primary btn-sm" id="nav-post-btn">
                  <Plus size={16} />
                  Post Vibe
                </Link>
                <Link href="/api/auth/signout" className="btn-ghost navbar-link" id="nav-logout">
                  <LogOut size={18} />
                </Link>
              </>
            ) : (
              <Link href="/auth/login" className="btn btn-primary btn-sm" id="nav-login-btn">
                <LogIn size={16} />
                Join Animo
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Bottom Navigation (Mobile) */}
      <nav className="bottom-nav" id="bottom-navbar">
        <div className="bottom-nav-items">
          {navLinks.slice(0, 2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`bottom-nav-item ${pathname === link.href ? "active" : ""}`}
              id={`bnav-${link.label.toLowerCase()}`}
            >
              <link.icon size={20} />
              <span>{link.label}</span>
            </Link>
          ))}

          <Link
            href={isLoggedIn ? "/post" : "/auth/login"}
            className="bottom-nav-post"
            id="bnav-post"
          >
            <Sparkles size={22} />
          </Link>

          {navLinks.slice(2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`bottom-nav-item ${pathname === link.href ? "active" : ""}`}
              id={`bnav-${link.label.toLowerCase()}`}
            >
              <link.icon size={20} />
              <span>{link.label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
