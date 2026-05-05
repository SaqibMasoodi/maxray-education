"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";

const careerLinks = [
  { label: "Medical / NEET", href: "/careers/mbbs", icon: "health_and_safety", desc: "MBBS, BDS & Allied Health" },
  { label: "Engineering / JEE", href: "/careers/engineering", icon: "engineering", desc: "B.Tech, NITs & IITs" },
  { label: "Study Abroad", href: "/careers/abroad", icon: "flight_takeoff", desc: "USA, UK, Canada & More" },
  { label: "Other Paths", href: "/careers/other", icon: "palette", desc: "Law, Design, Commerce & Arts" },
];



function DropdownTrigger({ label, isOpen, onClick, onMouseEnter, onMouseLeave }) {
  return (
    <button
      className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center gap-1 ${
        isOpen
          ? "text-secondary bg-secondary/5"
          : "text-on-surface-variant hover:text-secondary hover:bg-secondary/5"
      }`}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {label}
      <span
        className={`material-symbols-outlined text-[16px] transition-transform duration-300 ${
          isOpen ? "rotate-180" : ""
        }`}
      >
        expand_more
      </span>
    </button>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // "careers" | "services" | null
  const navRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleEnter = (key) => {
    clearTimeout(timeoutRef.current);
    setOpenDropdown(key);
  };

  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => setOpenDropdown(null), 200);
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] px-4 md:px-6 pt-3">
      <nav
        ref={navRef}
        className={`max-w-[1280px] mx-auto rounded-[2rem] transition-all duration-500 border border-secondary/10 ${
          scrolled
            ? "bg-white/80 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.06)] border-white/60"
            : "bg-white/40 backdrop-blur-md border-white/30 shadow-sm"
        }`}
      >
        <div className="flex justify-between items-center px-4 md:px-8 h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 md:gap-3 font-[var(--font-display)] group">
            <Image 
              src="/logo/maxraylogo.png" 
              alt="MaxRay Logo" 
              width={36} 
              height={36} 
              className="rounded-xl group-hover:scale-105 transition-transform object-contain md:w-10 md:h-10"
            />
            <span className="text-base md:text-xl font-extrabold tracking-tight text-on-surface">MaxRay Education</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-0.5 font-[var(--font-display)]">
            {/* Home */}
            <Link
              href="/"
              className="px-4 py-2 rounded-xl text-sm font-semibold text-on-surface-variant hover:text-secondary hover:bg-secondary/5 transition-all duration-200"
            >
              Home
            </Link>

            {/* Careers Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleEnter("careers")}
              onMouseLeave={handleLeave}
            >
              <DropdownTrigger
                label="Careers"
                isOpen={openDropdown === "careers"}
                onClick={() => setOpenDropdown(openDropdown === "careers" ? null : "careers")}
              />
              <div
                className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all duration-300 ${
                  openDropdown === "careers"
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-2 pointer-events-none"
                }`}
              >
                <div className="w-[340px] bg-white/90 backdrop-blur-2xl rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-white/60 p-2">
                  {careerLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      className="flex items-center gap-4 px-4 py-3.5 rounded-xl hover:bg-secondary/5 transition-all duration-200 group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-secondary/8 flex items-center justify-center shrink-0 group-hover:bg-secondary/15 group-hover:scale-105 transition-all duration-200">
                        <span className="material-symbols-outlined text-secondary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                          {item.icon}
                        </span>
                      </div>
                      <div>
                        <div className="text-sm font-bold text-on-surface group-hover:text-secondary transition-colors">{item.label}</div>
                        <div className="text-xs text-on-surface-variant">{item.desc}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Services Link */}
            <Link
              href="/services"
              className="px-4 py-2 rounded-xl text-sm font-semibold text-on-surface-variant hover:text-secondary hover:bg-secondary/5 transition-all duration-200"
            >
              Services
            </Link>

            {/* Testimonials */}
            <Link
              href="/testimonials"
              className="px-4 py-2 rounded-xl text-sm font-semibold text-on-surface-variant hover:text-secondary hover:bg-secondary/5 transition-all duration-200"
            >
              Stories
            </Link>

            {/* Contact */}
            <Link
              href="/contact"
              className="px-4 py-2 rounded-xl text-sm font-semibold text-on-surface-variant hover:text-secondary hover:bg-secondary/5 transition-all duration-200"
            >
              Contact
            </Link>

            {/* About (last) */}
            <Link
              href="/about"
              className="px-4 py-2 rounded-xl text-sm font-semibold text-on-surface-variant hover:text-secondary hover:bg-secondary/5 transition-all duration-200"
            >
              About
            </Link>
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
            className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-colors relative z-[60]"
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined text-xl">
              {mobileOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </nav>

      {/* Full-Screen Mobile Menu Overlay */}
      <div
        className={`md:hidden fixed inset-0 z-[55] transition-all duration-400 ease-out ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-white/95 backdrop-blur-2xl transition-opacity duration-300 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileOpen(false)}
        />

        {/* Menu Content */}
        <div
          className={`relative z-10 flex flex-col h-full pt-24 pb-8 px-8 transition-transform duration-400 ease-out ${
            mobileOpen ? "translate-y-0" : "-translate-y-8"
          }`}
        >
          <div className="flex-grow overflow-y-auto space-y-2">
            <Link
              href="/"
              className="block px-4 py-4 rounded-2xl text-on-surface font-bold text-lg hover:bg-secondary/5 hover:text-secondary transition-all"
              onClick={() => setMobileOpen(false)}
            >
              Home
            </Link>

            {/* Career Paths Section */}
            <div className="px-4 pt-4 pb-1">
              <span className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-[0.2em]">
                Career Paths
              </span>
            </div>
            {careerLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-4 px-4 py-3.5 rounded-2xl text-on-surface font-semibold text-base hover:bg-secondary/5 hover:text-secondary transition-all"
                onClick={() => setMobileOpen(false)}
              >
                <div className="w-10 h-10 rounded-xl bg-secondary/8 flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-secondary text-xl"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {item.icon}
                  </span>
                </div>
                <div>
                  <div className="text-sm font-bold">{item.label}</div>
                  <div className="text-xs text-on-surface-variant">{item.desc}</div>
                </div>
              </Link>
            ))}

            <div className="h-px bg-outline-variant/15 my-3 mx-4" />

            <Link
              href="/services"
              className="block px-4 py-4 rounded-2xl text-on-surface font-bold text-lg hover:bg-secondary/5 hover:text-secondary transition-all"
              onClick={() => setMobileOpen(false)}
            >
              Our Services
            </Link>
            <Link
              href="/testimonials"
              className="block px-4 py-4 rounded-2xl text-on-surface font-bold text-lg hover:bg-secondary/5 hover:text-secondary transition-all"
              onClick={() => setMobileOpen(false)}
            >
              Success Stories
            </Link>
            <Link
              href="/contact"
              className="block px-4 py-4 rounded-2xl text-on-surface font-bold text-lg hover:bg-secondary/5 hover:text-secondary transition-all"
              onClick={() => setMobileOpen(false)}
            >
              Contact
            </Link>
            <Link
              href="/about"
              className="block px-4 py-4 rounded-2xl text-on-surface font-bold text-lg hover:bg-secondary/5 hover:text-secondary transition-all"
              onClick={() => setMobileOpen(false)}
            >
              About Us
            </Link>
          </div>

          {/* Bottom CTA */}
          <div className="mt-auto pt-6">
            <Link
              href="/assessment"
              className="block w-full text-center px-6 py-4 bg-secondary text-white font-extrabold rounded-2xl text-base shadow-xl shadow-secondary/25 hover:shadow-secondary/40 transition-all"
              onClick={() => setMobileOpen(false)}
            >
              Start Free Assessment
            </Link>
            <p className="text-center text-xs text-on-surface-variant mt-3">
              career.maxray@gmail.com · Mon–Sat 10 AM – 5 PM
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
