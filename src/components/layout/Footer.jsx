import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white/40 backdrop-blur-md border-t border-outline-variant/20">
      <div className="max-w-[1280px] mx-auto px-6 md:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 text-lg font-extrabold text-on-surface mb-2">
              <span className="w-2 h-2 bg-secondary rounded-full" />
              MaxRay Education
            </div>
            <p className="text-xs text-on-surface-variant uppercase tracking-widest font-semibold font-[var(--font-display)]">
              © {new Date().getFullYear()} MaxRay Education. All rights
              reserved.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-6 md:gap-8">
            {[
              { label: "Careers", href: "/careers/mbbs" },
              { label: "About", href: "/about" },
              { label: "Contact", href: "/contact" },
              { label: "Privacy Policy", href: "#" },
            ].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs uppercase tracking-widest font-semibold text-on-surface-variant hover:text-secondary transition-colors duration-200 font-[var(--font-display)]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-8 pt-6 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-on-surface-variant">
            Helping students find clarity since 2026.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/918493045943"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-on-tertiary-container/10 text-on-tertiary-container rounded-full text-xs font-bold hover:bg-on-tertiary-container/20 transition-colors"
            >
              <span className="material-symbols-outlined text-base">chat</span>
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
