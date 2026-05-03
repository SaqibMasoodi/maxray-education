import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CareerSwitcher from "@/components/careers/CareerSwitcher";
import Link from "next/link";
import { careerPaths } from "@/data/careerPaths";

const slugToKey = {
  mbbs: "neet",
  engineering: "jee",
  abroad: "abroad",
  other: "other",
};

export async function generateStaticParams() {
  return Object.keys(slugToKey).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const key = slugToKey[slug];
  const path = key ? careerPaths[key] : null;
  if (!path) return { title: "Career — MaxRay Education" };
  return {
    title: `${path.title} — MaxRay Education`,
    description: path.description,
  };
}

export default async function CareerPage({ params }) {
  const { slug } = await params;
  const key = slugToKey[slug];
  const path = key ? careerPaths[key] : null;

  if (!path) {
    return (
      <>
        <Navbar />
        <main className="pt-24 pb-20 mesh-bg min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-[var(--font-display)] text-4xl font-bold text-on-surface mb-4">
              Career path not found
            </h1>
            <Link href="/" className="text-secondary font-bold hover:underline">
              ← Back to Home
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20 mesh-bg min-h-screen">
        {/* Hero */}
        <section className="px-6 md:px-8 max-w-[1280px] mx-auto mb-10">
          <div className="relative overflow-hidden bg-primary-container rounded-[3rem] p-12 md:p-20 text-white">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 -skew-x-12 translate-x-1/4" />
            <div className="absolute -bottom-16 -right-16 opacity-10">
              <span
                className="material-symbols-outlined text-[200px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                {path.icon}
              </span>
            </div>
            <div className="relative z-10 max-w-2xl">
              <div className="text-tertiary-fixed font-bold tracking-widest text-xs uppercase mb-4">
                Career Path
              </div>
              <h1 className="font-[var(--font-display)] text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-tight mb-4">
                {path.title}
              </h1>
              <p className="text-white/75 text-lg leading-relaxed mb-8">
                {path.description}
              </p>
              <Link
                href="/assessment"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-container font-bold rounded-xl hover:scale-105 transition-all shadow-xl"
              >
                Get Personalised Guidance
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Career Switcher Tabs */}
        <CareerSwitcher />

        {/* Stats */}
        <section className="px-6 md:px-8 max-w-[1280px] mx-auto mb-24">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {Object.entries(path.stats).map(([key, val]) => (
              <div
                key={key}
                className="glass-card p-8 rounded-3xl text-center"
              >
                <div className="text-3xl font-extrabold text-secondary mb-2">
                  {val}
                </div>
                <div className="text-xs uppercase tracking-widest font-bold text-on-surface-variant">
                  {key}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Top Institutions */}
        <section className="px-6 md:px-8 max-w-[1280px] mx-auto mb-24">
          <h2 className="font-[var(--font-display)] text-2xl font-bold text-on-surface mb-8 text-center">
            Top Institutions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {path.examples.map((inst, i) => (
              <div
                key={inst}
                className="glass-card glass-card-hover p-6 rounded-2xl flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                  <span className="text-secondary font-extrabold text-sm">
                    {i + 1}
                  </span>
                </div>
                <span className="font-semibold text-on-surface">{inst}</span>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 md:px-8 max-w-[1280px] mx-auto">
          <div className="bg-secondary rounded-[3rem] p-12 md:p-16 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-2/3 h-full bg-white/10 -skew-x-12 translate-x-1/4" />
            <div className="relative z-10">
              <h2 className="font-[var(--font-display)] text-3xl font-bold text-white mb-4">
                Is {path.title} right for you?
              </h2>
              <p className="text-white/80 mb-8 max-w-lg mx-auto">
                Take our free assessment and find out. A MaxRay counsellor will
                review your profile and call you within 24 hours.
              </p>
              <Link
                href="/assessment"
                className="inline-flex items-center gap-2 px-10 py-5 bg-white text-secondary font-extrabold rounded-2xl hover:scale-105 transition-all shadow-xl text-lg"
              >
                Start Free Assessment
                <span className="material-symbols-outlined">rocket_launch</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
