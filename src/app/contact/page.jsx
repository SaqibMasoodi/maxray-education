import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";

export const metadata = {
  title: "Contact — MaxRay Education",
  description: "Get in touch with MaxRay Education for career counselling queries.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20 mesh-bg min-h-screen">
        <section className="px-6 md:px-8 max-w-[1280px] mx-auto">
          <div className="text-center mb-16">
            <div className="text-secondary font-bold tracking-widest text-xs uppercase mb-4">
              Contact Us
            </div>
            <h1 className="font-[var(--font-display)] text-[clamp(2rem,5vw,3.5rem)] font-extrabold text-on-surface mb-4">
              We&apos;d love to hear from you
            </h1>
            <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">
              Have a question, or just want to chat? Reach out through any of
              these channels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
            {[
              {
                icon: "chat",
                title: "WhatsApp",
                detail: "Chat with us instantly",
                href: "https://wa.me/918493045943",
                color: "on-tertiary-container",
                bg: "tertiary-fixed/20",
              },
              {
                icon: "mail",
                title: "Email",
                detail: "hello@maxrayeducation.com",
                href: "mailto:hello@maxrayeducation.com",
                color: "secondary",
                bg: "secondary/10",
              },
              {
                icon: "call",
                title: "Phone",
                detail: "+91 84930 45943",
                href: "tel:+918493045943",
                color: "on-secondary-fixed-variant",
                bg: "secondary-fixed/30",
              },
            ].map((item) => (
              <a
                key={item.title}
                href={item.href}
                target={item.title === "WhatsApp" ? "_blank" : undefined}
                rel={item.title === "WhatsApp" ? "noopener noreferrer" : undefined}
                className="glass-card glass-card-hover p-8 rounded-3xl text-center block"
              >
                <div
                  className={`w-16 h-16 rounded-2xl bg-${item.bg} flex items-center justify-center mx-auto mb-5`}
                >
                  <span
                    className={`material-symbols-outlined text-${item.color} text-3xl`}
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {item.icon}
                  </span>
                </div>
                <h3 className="font-[var(--font-display)] text-lg font-bold text-on-surface mb-1">
                  {item.title}
                </h3>
                <p className="text-on-surface-variant text-sm">{item.detail}</p>
              </a>
            ))}
          </div>

          {/* Quick CTA */}
          <div className="glass-card p-10 rounded-3xl max-w-2xl mx-auto text-center">
            <h3 className="font-[var(--font-display)] text-xl font-bold text-on-surface mb-3">
              Prefer to start with the assessment?
            </h3>
            <p className="text-on-surface-variant text-sm mb-6">
              Fill our 5-minute assessment and a counsellor will reach out to
              you within 24 hours — no need to call.
            </p>
            <Link
              href="/assessment"
              className="inline-flex items-center gap-2 px-8 py-4 bg-secondary text-white font-bold rounded-xl hover:scale-[1.03] transition-all shadow-lg shadow-secondary/20"
            >
              Start Free Assessment
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
