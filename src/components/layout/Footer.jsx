import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-white/40 backdrop-blur-md border-t border-outline-variant/20">
      <div className="max-w-[1280px] mx-auto px-6 md:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <Image 
                src="/logo/maxraylogo.png" 
                alt="MaxRay Logo" 
                width={32} 
                height={32} 
                className="rounded-lg object-contain"
              />
              <span className="text-lg font-extrabold tracking-tight text-on-surface font-[var(--font-display)]">
                MaxRay Education
              </span>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed mb-4">
              Helping students find clarity after 12th — India & Abroad options covered.
            </p>
            <div className="flex flex-col items-start gap-4 mb-4">
              <a
                href="https://wa.me/919810906692"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-on-tertiary-container/10 text-on-tertiary-container rounded-full text-xs font-bold hover:bg-on-tertiary-container/20 transition-colors"
              >
                <span className="material-symbols-outlined text-base">chat</span>
                WhatsApp Us
              </a>
              <div className="text-xs text-on-surface-variant space-y-2 mt-2">
                <p className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-[14px] mt-0.5">location_on</span>
                  <span>89, Wani Manzil, 2nd Floor,<br/>Lambert Lane, Residency Road,<br/>Srinagar, J&K 190001</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[14px]">mail</span>
                  <a href="mailto:career.maxray@gmail.com" className="hover:text-secondary">career.maxray@gmail.com</a>
                </p>
                <p className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[14px]">schedule</span>
                  <span>Mon-Sat, 10 AM - 5 PM</span>
                </p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-[var(--font-display)] font-bold text-on-surface text-sm mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Contact", href: "/contact" },
                { label: "Testimonials", href: "/testimonials" },
                { label: "Assessment", href: "/assessment" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-on-surface-variant hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Career Paths */}
          <div>
            <h4 className="font-[var(--font-display)] font-bold text-on-surface text-sm mb-4">
              Career Paths
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Medical / NEET", href: "/careers/mbbs" },
                { label: "Engineering / JEE", href: "/careers/engineering" },
                { label: "Study Abroad", href: "/careers/abroad" },
                { label: "Other Paths", href: "/careers/other" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-on-surface-variant hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-[var(--font-display)] font-bold text-on-surface text-sm mb-4">
              Services
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Counselling", href: "/services#counselling" },
                { label: "University Shortlisting", href: "/services#university-shortlisting" },
                { label: "Visa Guidance", href: "/services#visa-guidance" },
                { label: "SOP Editing", href: "/services#sop-editing" },
                { label: "Scholarship Help", href: "/services#scholarship-assistance" },
                { label: "Loan Assistance", href: "/services#loan-assistance" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-on-surface-variant hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-on-surface-variant">
            © {new Date().getFullYear()} MaxRay Education. All rights reserved.
          </p>
          <div className="flex gap-6">
            {[
              { label: "Privacy Policy", href: "/privacy-policy" },
              { label: "Terms & Conditions", href: "/terms-and-conditions" },
            ].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs text-on-surface-variant hover:text-secondary transition-colors font-medium"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
