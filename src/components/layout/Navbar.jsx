"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Careers", href: "/careers/mbbs" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <div className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 pt-3">
      <nav
        className={`max-w-[1200px] mx-auto rounded-2xl transition-all duration-500 ${
          scrolled
            ? "bg-white/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] border border-white/60"
            : "bg-white/40 backdrop-blur-md border border-white/30"
        }`}
      >
        <div className="flex justify-between items-center px-5 md:px-6 h-14">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 font-[var(--font-display)]"
          >
            <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center shadow-md shadow-secondary/25">
              <span className="text-white text-xs font-black tracking-tighter">MR</span>
            </div>
            <span className="text-lg font-extrabold tracking-tight text-on-surface">
              MaxRay
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1 font-[var(--font-display)]">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-on-surface-variant hover:text-secondary hover:bg-secondary/5 transition-all duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            <Link
              href="/assessment"
              className="px-5 py-2 bg-secondary text-white font-bold rounded-xl text-sm hover:shadow-lg hover:shadow-secondary/30 hover:scale-[1.03] active:scale-95 transition-all duration-200"
            >
              Start Assessment
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-colors"
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined text-xl">
              {mobileOpen ? "close" : "menu"}
            </span>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
            mobileOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-5 pb-5 pt-2 space-y-1 border-t border-outline-variant/10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-3 rounded-xl text-on-surface font-semibold text-sm hover:bg-secondary/5 hover:text-secondary transition-all"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/assessment"
              className="block w-full text-center px-5 py-3 bg-secondary text-white font-bold rounded-xl text-sm mt-2"
              onClick={() => setMobileOpen(false)}
            >
              Start Free Assessment
            </Link>
          </div>
        </div>
      </nav>
    </div>
  );
}
