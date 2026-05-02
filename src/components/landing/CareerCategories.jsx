import Link from "next/link";
import { careerPaths } from "@/data/careerPaths";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function CareerCategories() {
  const paths = Object.values(careerPaths);

  return (
    <section className="py-[120px] px-6 md:px-8 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/8 rounded-full organic-blob-lg" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-tertiary-fixed/10 rounded-full organic-blob" />

      <div className="max-w-[1280px] mx-auto relative z-10">
        {/* Section Header */}
        <ScrollReveal className="mb-16 text-center max-w-2xl mx-auto">
          <h2 className="font-[var(--font-display)] text-[clamp(2rem,4vw,3rem)] font-bold text-on-surface mb-4">
            Find your <span className="text-secondary">career direction</span>
          </h2>
          <p className="text-on-surface-variant text-lg">
            Explore the major paths available to you. Not sure? That&apos;s
            exactly what our assessment is for.
          </p>
        </ScrollReveal>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* NEET — Large card */}
          <ScrollReveal delay={0} className="md:col-span-8">
            <div className="glass-card glass-card-hover p-10 rounded-3xl group overflow-hidden relative h-full">
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-tertiary-fixed/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span
                    className="material-symbols-outlined text-on-tertiary-container text-3xl"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {paths[0].icon}
                  </span>
                </div>
                <h3 className="font-[var(--font-display)] text-2xl font-bold text-on-surface mb-3">
                  {paths[0].title}
                </h3>
                <p className="text-on-surface-variant mb-4 max-w-lg">
                  {paths[0].description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {paths[0].examples.map((college) => (
                    <span
                      key={college}
                      className="px-3 py-1.5 bg-tertiary-fixed/10 text-on-tertiary-fixed-variant rounded-full text-xs font-semibold"
                    >
                      {college}
                    </span>
                  ))}
                </div>
                <Link
                  href="/careers/mbbs"
                  className="text-on-tertiary-container font-bold text-sm hover:underline underline-offset-4 flex items-center gap-1"
                >
                  Explore Medical Paths
                  <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </Link>
              </div>
              <div className="absolute right-0 bottom-0 w-1/3 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                <span
                  className="material-symbols-outlined text-[200px] leading-none"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  health_and_safety
                </span>
              </div>
            </div>
          </ScrollReveal>

          {/* JEE — Small card */}
          <ScrollReveal delay={150} className="md:col-span-4">
            <div className="bg-secondary p-10 rounded-3xl text-white flex flex-col justify-center relative overflow-hidden group h-full">
              <span
                className="material-symbols-outlined text-4xl text-tertiary-fixed mb-6 block group-hover:scale-110 transition-transform duration-300"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                {paths[1].icon}
              </span>
              <h3 className="font-[var(--font-display)] text-xl font-bold mb-3">
                {paths[1].title}
              </h3>
              <p className="text-white/80 text-sm mb-4">
                {paths[1].subtitle}. IITs, NITs, and 3500+ options.
              </p>
              <Link
                href="/careers/engineering"
                className="text-tertiary-fixed font-bold text-sm hover:underline underline-offset-4 flex items-center gap-1"
              >
                Explore Engineering
                <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </Link>
            </div>
          </ScrollReveal>

          {/* Abroad — Small card */}
          <ScrollReveal delay={0} className="md:col-span-4">
            <div className="glass-card glass-card-hover p-10 rounded-3xl group h-full">
              <span
                className="material-symbols-outlined text-3xl text-on-secondary-fixed-variant mb-4 block group-hover:scale-110 transition-transform duration-300"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                {paths[2].icon}
              </span>
              <h4 className="font-[var(--font-display)] text-xl font-bold text-on-surface mb-2">
                {paths[2].title}
              </h4>
              <p className="text-on-surface-variant text-sm mb-4">
                USA, UK, Canada, Australia & more.
              </p>
              <Link
                href="/careers/abroad"
                className="text-secondary font-bold text-sm hover:underline underline-offset-4"
              >
                Learn More →
              </Link>
            </div>
          </ScrollReveal>

          {/* Other — Large card */}
          <ScrollReveal delay={150} className="md:col-span-8">
            <div className="bg-primary-container p-10 rounded-3xl text-white flex items-center gap-8 relative overflow-hidden group h-full">
              <div className="relative z-10 flex-1">
                <h4 className="font-[var(--font-display)] text-2xl font-bold mb-2">
                  Not Sure? We&apos;ve Got You.
                </h4>
                <p className="text-white/70 mb-4">
                  Commerce, Law, Design, Arts — there are 50+ career paths beyond
                  NEET and JEE. Our assessment covers them all.
                </p>
                <Link
                  href="/assessment"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-container font-bold rounded-xl hover:bg-surface-container-low transition-all text-sm"
                >
                  Take the Free Assessment
                  <span className="material-symbols-outlined text-base">
                    arrow_forward
                  </span>
                </Link>
              </div>
              <div className="relative z-10 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 text-center min-w-[120px] group-hover:scale-105 transition-transform duration-300 hidden sm:block">
                <div className="text-3xl font-extrabold text-tertiary-fixed">
                  50+
                </div>
                <div className="text-[10px] uppercase font-bold opacity-70">
                  Career Paths
                </div>
              </div>
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
