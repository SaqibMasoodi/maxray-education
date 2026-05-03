import { howItWorks } from "@/data/careerPaths";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function HowItWorks() {
  return (
    <section className="py-[120px] px-6 md:px-8 bg-white relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute top-0 left-0 w-full h-full bg-white pointer-events-none" />

      <div className="max-w-[1280px] mx-auto relative z-10">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16 max-w-2xl mx-auto">
          <div className="text-secondary font-bold tracking-widest text-xs uppercase mb-4">
            Simple 3-Step Process
          </div>
          <h2 className="font-[var(--font-display)] text-[clamp(2rem,4vw,3rem)] font-bold text-on-surface leading-tight mb-4">
            How MaxRay works
          </h2>
          <p className="text-on-surface-variant text-lg">
            From confusion to clarity in three simple steps. No signup, no
            payment — just honest guidance.
          </p>
        </ScrollReveal>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-16 left-[16.67%] right-[16.67%] h-0.5">
            <div className="w-full h-full vibrant-gradient rounded-full opacity-30" />
          </div>

          {howItWorks.map((step, i) => (
            <ScrollReveal
              key={step.step}
              delay={i * 150}
              className="flex flex-col items-center text-center group"
            >
              {/* Step number circle */}
              <div className="relative mb-8">
                <div className="w-20 h-20 rounded-full bg-secondary text-white flex items-center justify-center shadow-lg shadow-secondary/20 group-hover:scale-110 group-hover:shadow-secondary/40 transition-all duration-300 relative z-10">
                  <span
                    className="material-symbols-outlined text-3xl"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {step.icon}
                  </span>
                </div>
                <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-extrabold flex items-center justify-center shadow-md">
                  {step.step}
                </div>
              </div>

              {/* Content */}
              <h3 className="font-[var(--font-display)] text-xl font-bold text-on-surface mb-3">
                {step.title}
              </h3>
              <p className="text-on-surface-variant text-sm max-w-xs leading-relaxed">
                {step.description}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
