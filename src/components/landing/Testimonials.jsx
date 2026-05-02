import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Priya S.",
      stage: "Class 12 · PCB",
      text: "I was completely lost between NEET and studying abroad. MaxRay helped me see all my options clearly. The counsellor already knew my profile before calling — that blew my mind!",
      emoji: "👩‍🔬",
    },
    {
      name: "Arjun K.",
      stage: "Dropper · JEE",
      text: "After my first failed attempt, I didn't know if I should try again or switch to something else. MaxRay's assessment gave me the clarity I needed.",
      emoji: "👨‍💻",
    },
    {
      name: "Sneha R.",
      stage: "Passed 12th · Commerce",
      text: "Everyone assumed I'd do B.Com, but the assessment showed I had strong design aptitude. Now I'm applying to NID. Thank you MaxRay!",
      emoji: "🎨",
    },
  ];

  return (
    <section className="py-[120px] px-6 md:px-8 bg-white relative">
      <div className="max-w-[1280px] mx-auto">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16 max-w-2xl mx-auto">
          <div className="text-secondary font-bold tracking-widest text-xs uppercase mb-4">
            Student Stories
          </div>
          <h2 className="font-[var(--font-display)] text-[clamp(2rem,4vw,3rem)] font-bold text-on-surface mb-4">
            Students who found their path
          </h2>
          <p className="text-on-surface-variant text-lg">
            Real stories from real students who went from confused to confident.
          </p>
        </ScrollReveal>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 150}>
              <div className="glass-card glass-card-hover p-8 rounded-3xl relative h-full">
                {/* Quote icon */}
                <span className="material-symbols-outlined text-secondary/20 text-5xl absolute top-6 right-6">
                  format_quote
                </span>

                {/* Content */}
                <div className="relative z-10">
                  <p className="text-on-surface-variant leading-relaxed mb-6 italic">
                    &ldquo;{t.text}&rdquo;
                  </p>

                  <div className="flex items-center gap-3 pt-4 border-t border-outline-variant/20">
                    <div className="w-12 h-12 rounded-full bg-secondary-fixed flex items-center justify-center text-xl">
                      {t.emoji}
                    </div>
                    <div>
                      <p className="font-bold text-on-surface text-sm">
                        {t.name}
                      </p>
                      <p className="text-xs text-on-surface-variant">
                        {t.stage}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
