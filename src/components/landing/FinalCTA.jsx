import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function FinalCTA() {
  return (
    <section className="py-[120px] px-6 md:px-8 overflow-hidden relative">
      <ScrollReveal>
      <div className="max-w-[1280px] mx-auto bg-secondary rounded-[2rem] md:rounded-[3rem] p-8 md:p-20 relative overflow-hidden shadow-2xl">
        {/* Internal animated background */}
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary-container to-secondary opacity-50 animate-pulse" style={{ animationDuration: "4s" }} />
        <div className="absolute top-0 right-0 w-2/3 h-full bg-white/10 -skew-x-12 translate-x-1/4 backdrop-blur-[2px]" />

        {/* Path decoration */}
        <svg
          className="absolute bottom-0 left-0 w-full h-full opacity-15 pointer-events-none"
          preserveAspectRatio="none"
          viewBox="0 0 1000 400"
        >
          <path
            className="animate-draw-path"
            d="M0 400 C 200 350, 400 380, 600 320 S 800 200, 1000 150"
            fill="none"
            stroke="white"
            strokeWidth="1"
          />
        </svg>

        <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto">
          <h2 className="font-[var(--font-display)] text-[clamp(2rem,4vw,3rem)] font-bold text-white mb-6 leading-tight">
            Ready to find your perfect career path?
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-xl">
            Take the free assessment now. A MaxRay counsellor will review your
            full profile and call you within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 w-full justify-center">
            <Link
              href="/assessment"
              className="px-10 py-5 bg-white text-secondary font-extrabold rounded-2xl hover:bg-surface-container-low hover:scale-105 transition-all shadow-xl text-lg flex items-center justify-center gap-2"
            >
              Start Free Assessment
              <span className="material-symbols-outlined">rocket_launch</span>
            </Link>
            <a
              href="https://wa.me/919810906692"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-5 border-2 border-white/30 text-white font-extrabold rounded-2xl hover:bg-white/10 hover:border-white transition-all text-lg flex items-center justify-center gap-2"
            >
              Chat on WhatsApp
              <span className="material-symbols-outlined">chat</span>
            </a>
          </div>
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
}
