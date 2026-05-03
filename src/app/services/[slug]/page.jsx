import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { services, serviceOrder } from "@/data/servicesData";

export async function generateStaticParams() {
  return serviceOrder.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = services[slug];
  if (!service) return { title: "Service — MaxRay Education" };
  return {
    title: `${service.title} — MaxRay Education`,
    description: service.description,
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = services[slug];

  if (!service) {
    return (
      <>
        <Navbar />
        <main className="pt-24 pb-20 mesh-bg min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-[var(--font-display)] text-4xl font-bold text-on-surface mb-4">
              Service not found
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

  // Find prev/next for navigation
  const currentIdx = serviceOrder.indexOf(slug);
  const prevSlug = currentIdx > 0 ? serviceOrder[currentIdx - 1] : null;
  const nextSlug = currentIdx < serviceOrder.length - 1 ? serviceOrder[currentIdx + 1] : null;

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20 mesh-bg min-h-screen">
        {/* Hero */}
        <section className="px-6 md:px-8 max-w-[1280px] mx-auto mb-16">
          <div className="relative overflow-hidden bg-secondary rounded-[3rem] p-12 md:p-20 text-white">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 -skew-x-12 translate-x-1/4" />
            <div className="absolute -bottom-16 -right-16 opacity-10">
              <span
                className="material-symbols-outlined text-[200px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                {service.icon}
              </span>
            </div>
            <div className="relative z-10 max-w-2xl">
              <div className="text-tertiary-fixed font-bold tracking-widest text-xs uppercase mb-4">
                Our Services
              </div>
              <h1 className="font-[var(--font-display)] text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-tight mb-4">
                {service.title}
              </h1>
              <p className="text-white/80 text-lg leading-relaxed mb-8">
                {service.subtitle}
              </p>
              <Link
                href="/assessment"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-secondary font-bold rounded-xl hover:scale-105 transition-all shadow-xl"
              >
                {service.cta}
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Description + Features */}
        <section className="px-6 md:px-8 max-w-[1280px] mx-auto mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Description */}
            <div>
              <h2 className="font-[var(--font-display)] text-2xl font-bold text-on-surface mb-6">
                What we do
              </h2>
              <p className="text-on-surface-variant leading-relaxed text-lg">
                {service.description}
              </p>
            </div>

            {/* Features */}
            <div className="glass-card p-8 rounded-3xl">
              <h3 className="font-[var(--font-display)] text-lg font-bold text-on-surface mb-6">
                What&apos;s included
              </h3>
              <div className="space-y-4">
                {service.features.map((feat) => (
                  <div key={feat} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <span
                        className="material-symbols-outlined text-secondary text-sm"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        check
                      </span>
                    </div>
                    <span className="text-on-surface font-medium">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="px-6 md:px-8 max-w-[1280px] mx-auto mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.entries(service.stats).map(([key, val]) => (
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

        {/* Browse Other Services */}
        <section className="px-6 md:px-8 max-w-[1280px] mx-auto mb-16">
          <h2 className="font-[var(--font-display)] text-2xl font-bold text-on-surface mb-8 text-center">
            Explore Other Services
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {serviceOrder
              .filter((s) => s !== slug)
              .slice(0, 8)
              .map((s) => (
                <Link
                  key={s}
                  href={`/services/${s}`}
                  className="glass-card glass-card-hover p-5 rounded-2xl flex flex-col items-center gap-3 text-center group"
                >
                  <span
                    className="material-symbols-outlined text-2xl text-secondary group-hover:scale-110 transition-transform"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {services[s].icon}
                  </span>
                  <span className="text-xs font-bold text-on-surface">
                    {services[s].title}
                  </span>
                </Link>
              ))}
          </div>
        </section>

        {/* Prev / Next Navigation */}
        <section className="px-6 md:px-8 max-w-[1280px] mx-auto mb-16">
          <div className="flex justify-between items-center">
            {prevSlug ? (
              <Link
                href={`/services/${prevSlug}`}
                className="flex items-center gap-2 text-on-surface-variant hover:text-secondary transition-colors font-semibold text-sm"
              >
                <span className="material-symbols-outlined text-base">arrow_back</span>
                {services[prevSlug].title}
              </Link>
            ) : (
              <div />
            )}
            {nextSlug ? (
              <Link
                href={`/services/${nextSlug}`}
                className="flex items-center gap-2 text-on-surface-variant hover:text-secondary transition-colors font-semibold text-sm"
              >
                {services[nextSlug].title}
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-6 md:px-8 max-w-[1280px] mx-auto">
          <div className="bg-primary-container rounded-[3rem] p-12 md:p-16 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-2/3 h-full bg-white/5 -skew-x-12 translate-x-1/4" />
            <div className="relative z-10">
              <h2 className="font-[var(--font-display)] text-3xl font-bold text-white mb-4">
                Ready to get started?
              </h2>
              <p className="text-white/80 mb-8 max-w-lg mx-auto">
                Take our free assessment and a MaxRay counsellor will guide you
                through every step of your journey.
              </p>
              <Link
                href="/assessment"
                className="inline-flex items-center gap-2 px-10 py-5 bg-white text-primary-container font-extrabold rounded-2xl hover:scale-105 transition-all shadow-xl text-lg"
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
