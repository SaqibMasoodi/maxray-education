import ScrollReveal from "@/components/ui/ScrollReveal";

export default function EducationFacts() {
  const facts = [
    {
      title: "Highly Competitive",
      stat: "5%",
      text: "Over 20 lakh students appear for NEET every year for just 1 lakh MBBS seats, making the selection rate incredibly narrow.",
      icon: "group",
    },
    {
      title: "Beyond the Basics",
      stat: "50+",
      text: "While most students focus only on Medicine and Engineering, there are over 50 mainstream career paths with massive growth potential.",
      icon: "alt_route",
    },
    {
      title: "Global Education",
      stat: "7L+",
      text: "More than 7 lakh Indian students choose to study abroad annually, seeking better research opportunities and international exposure.",
      icon: "public",
    },
  ];

  return (
    <section className="py-[120px] px-6 md:px-8 bg-white relative">
      <div className="max-w-[1280px] mx-auto">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16 max-w-2xl mx-auto">
          <div className="text-secondary font-bold tracking-widest text-xs uppercase mb-4">
            Did You Know?
          </div>
          <h2 className="font-[var(--font-display)] text-[clamp(2rem,4vw,3rem)] font-bold text-on-surface mb-4">
            The Reality of Career Choices
          </h2>
          <p className="text-on-surface-variant text-lg">
            Understanding the education landscape is the first step towards making an informed decision.
          </p>
        </ScrollReveal>
 
        {/* Facts Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {facts.map((f, i) => (
            <ScrollReveal key={f.title} delay={i * 150}>
              <div className="glass-card glass-card-hover p-8 rounded-3xl relative h-full flex flex-col">
                {/* Background icon */}
                <span className="material-symbols-outlined text-secondary/5 text-8xl absolute -bottom-4 -right-4 pointer-events-none" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {f.icon}
                </span>
 
                {/* Content */}
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-14 h-14 rounded-2xl bg-secondary-fixed flex items-center justify-center mb-6 shadow-sm">
                    <span className="material-symbols-outlined text-secondary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                      {f.icon}
                    </span>
                  </div>
                  
                  <div className="mb-2">
                    <span className="text-4xl font-extrabold text-on-surface mr-2">{f.stat}</span>
                  </div>
                  <h3 className="font-bold text-lg text-on-surface mb-3">
                    {f.title}
                  </h3>
                  <p className="text-on-surface-variant leading-relaxed flex-grow">
                    {f.text}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
