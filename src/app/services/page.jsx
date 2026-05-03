import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { services, serviceOrder } from "@/data/servicesData";

export const metadata = {
  title: "Our Services — MaxRay Education",
  description: "Explore our comprehensive range of educational services, from counselling to post-landing support.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20 bg-white min-h-screen">
        {/* Hero */}
        <section className="px-6 md:px-8 max-w-[1280px] mx-auto mb-16 text-center">
          <h1 className="font-[var(--font-display)] text-[clamp(2.5rem,5vw,4rem)] font-extrabold text-on-surface mb-6">
            Our <span className="text-secondary">Services</span>
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">
            Everything you need for a successful educational journey, brought together in one place.
          </p>
        </section>

        {/* Services Directory (Quick Links) */}
        <section className="px-6 md:px-8 max-w-[1280px] mx-auto mb-20">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {serviceOrder.map((slug) => (
              <a
                key={slug}
                href={`#${slug}`}
                className="glass-card glass-card-hover p-4 rounded-2xl flex items-center gap-3 group transition-all"
              >
                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <span
                    className="material-symbols-outlined text-secondary text-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {services[slug].icon}
                  </span>
                </div>
                <span className="font-bold text-sm text-on-surface leading-tight">
                  {services[slug].title}
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* All Services Listed Linear */}
        <div className="space-y-24">
          {serviceOrder.map((slug, index) => {
            const service = services[slug];
            const isEven = index % 2 === 0;

            return (
              <section
                key={slug}
                id={slug}
                className="px-6 md:px-8 max-w-[1280px] mx-auto scroll-mt-32"
              >
                <div className={`flex flex-col lg:flex-row gap-12 items-center ${isEven ? "" : "lg:flex-row-reverse"}`}>
                  
                  {/* Service Visual / Card */}
                  <div className="w-full lg:w-1/2">
                    <div className="relative overflow-hidden bg-secondary rounded-[3rem] p-10 md:p-12 text-white h-full min-h-[350px] flex flex-col justify-center">
                      <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 -skew-x-12 translate-x-1/4" />
                      <div className="absolute -bottom-10 -right-10 opacity-10">
                        <span
                          className="material-symbols-outlined text-[150px]"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          {service.icon}
                        </span>
                      </div>
                      <div className="relative z-10">
                        <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-6">
                           <span
                            className="material-symbols-outlined text-4xl text-white"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                           >
                             {service.icon}
                           </span>
                        </div>
                        <h2 className="font-[var(--font-display)] text-3xl md:text-4xl font-extrabold leading-tight mb-3">
                          {service.title}
                        </h2>
                        <div className="text-white/80 font-medium text-lg">
                          {service.subtitle}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Service Details */}
                  <div className="w-full lg:w-1/2 space-y-8">
                    <div>
                      <p className="text-on-surface-variant leading-relaxed text-lg mb-6">
                        {service.description}
                      </p>
                    </div>

                    <div className="glass-card p-6 rounded-3xl">
                      <h3 className="font-[var(--font-display)] text-lg font-bold text-on-surface mb-4">
                        What&apos;s included
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {service.features.map((feat) => (
                          <div key={feat} className="flex items-start gap-3">
                            <div className="w-5 h-5 rounded-full bg-secondary/10 flex items-center justify-center shrink-0 mt-0.5">
                              <span
                                className="material-symbols-outlined text-secondary text-xs"
                                style={{ fontVariationSettings: "'FILL' 1" }}
                              >
                                check
                              </span>
                            </div>
                            <span className="text-on-surface text-sm font-medium">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-4 pt-2">
                      <Link
                        href="/assessment"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-white font-bold rounded-xl hover:bg-secondary/90 transition-all shadow-md text-sm"
                      >
                        {service.cta}
                        <span className="material-symbols-outlined text-base">arrow_forward</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Final CTA */}
        <section className="px-6 md:px-8 max-w-[1280px] mx-auto mt-32">
          <div className="bg-primary-container rounded-[3rem] p-12 md:p-16 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-2/3 h-full bg-white/5 -skew-x-12 translate-x-1/4" />
            <div className="relative z-10">
              <h2 className="font-[var(--font-display)] text-3xl font-bold text-white mb-4">
                Not sure where to start?
              </h2>
              <p className="text-white/80 mb-8 max-w-lg mx-auto">
                Take our free assessment to get personalized recommendations and talk to a MaxRay counsellor.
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
