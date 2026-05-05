import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";

export const metadata = {
  title: "About — MaxRay Education",
  description:
    "Learn about MaxRay Education's mission to help students find clarity after 12th through expert counselling.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20 bg-white min-h-screen">
        {/* Hero */}
        <section className="px-6 md:px-8 max-w-[1280px] mx-auto mb-24">
          <div className="relative overflow-hidden bg-primary-container rounded-[3rem] p-12 md:p-20 text-white">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 -skew-x-12 translate-x-1/4" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-secondary/20 rounded-full organic-blob-lg" />
            <div className="relative z-10 max-w-2xl">
              <div className="text-tertiary-fixed font-bold tracking-widest text-xs uppercase mb-4">
                About Us
              </div>
              <h1 className="font-[var(--font-display)] text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-tight mb-6">
                We help students go from confused to confident
              </h1>
              <p className="text-white/75 text-lg leading-relaxed">
                MaxRay Education was born from a simple observation — too many
                brilliant students make career decisions based on incomplete
                information, peer pressure, or coaching centre marketing.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Values */}
        <section className="px-6 md:px-8 max-w-[1280px] mx-auto mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-card p-10 rounded-3xl">
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mb-6">
                <span
                  className="material-symbols-outlined text-secondary text-3xl"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  flag
                </span>
              </div>
              <h2 className="font-[var(--font-display)] text-2xl font-bold text-on-surface mb-4">
                Our Mission
              </h2>
              <p className="text-on-surface-variant leading-relaxed">
                To give every student after 12th access to structured,
                personalised career guidance — not generic advice, but a real
                roadmap built on their unique profile, strengths, and
                aspirations.
              </p>
            </div>

            <div className="glass-card p-10 rounded-3xl">
              <div className="w-14 h-14 rounded-2xl bg-tertiary-fixed/20 flex items-center justify-center mb-6">
                <span
                  className="material-symbols-outlined text-on-tertiary-container text-3xl"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  visibility
                </span>
              </div>
              <h2 className="font-[var(--font-display)] text-2xl font-bold text-on-surface mb-4">
                Our Vision
              </h2>
              <p className="text-on-surface-variant leading-relaxed">
                A world where no student picks the wrong career because they
                didn&apos;t know their options. Where guidance is affordable,
                accessible, and genuinely helpful.
              </p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="px-6 md:px-8 max-w-[1280px] mx-auto mb-24">
          <div className="bg-surface-container-low rounded-[2rem] md:rounded-[3rem] p-6 md:p-16 border border-outline-variant/10">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="w-full md:w-1/3 flex justify-center">
                <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-secondary/10 border-4 border-white shadow-xl flex items-center justify-center overflow-hidden">
                   <span className="material-symbols-outlined text-secondary text-6xl" style={{ fontVariationSettings: "'FILL' 1" }}>person</span>
                </div>
              </div>
              <div className="w-full md:w-2/3 text-center md:text-left">
                <div className="text-secondary font-bold tracking-widest text-xs uppercase mb-2">
                  Leadership
                </div>
                <h2 className="font-[var(--font-display)] text-3xl font-extrabold text-on-surface mb-2">
                  Rouf Ahmad Shah
                </h2>
                <p className="text-on-surface-variant font-bold text-lg mb-6">Senior Counsellor & Founder</p>
                <p className="text-on-surface-variant leading-relaxed mb-6 max-w-2xl">
                  Since founding MaxRay Education in 2023, Rouf has been dedicated to demystifying the complex world of higher education for students in Srinagar and beyond. With a deep understanding of both Indian competitive exams (NEET/JEE) and international study pathways, he brings a human-first approach to career guidance.
                </p>
                <div className="flex items-center justify-center md:justify-start gap-4">
                  <a href="https://wa.me/919810906692" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-secondary/10 text-secondary rounded-full font-bold hover:bg-secondary/20 transition-all text-sm">
                    <span className="material-symbols-outlined text-sm">chat</span> Connect Directly
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why MaxRay */}
        <section className="px-6 md:px-8 max-w-[1280px] mx-auto mb-24">
          <div className="text-center mb-16">
            <h2 className="font-[var(--font-display)] text-[clamp(2rem,4vw,3rem)] font-bold text-on-surface mb-4">
              Why students trust MaxRay
            </h2>
            <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">
              We&apos;re not a coaching centre. We don&apos;t sell courses. We help you
              make the right choice — that&apos;s it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "person",
                title: "Human-First",
                desc: "Every student talks to a real counsellor who has already reviewed their full profile before calling.",
              },
              {
                icon: "verified",
                title: "No Hidden Agenda",
                desc: "We don't push specific colleges or coaching centres. Our only goal is finding the best fit for you.",
              },
              {
                icon: "speed",
                title: "Fast & Free Start",
                desc: "The assessment takes 5 minutes and costs nothing. You get a path preview instantly and a call within 24 hours.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="glass-card glass-card-hover p-8 rounded-3xl text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-6">
                  <span
                    className="material-symbols-outlined text-secondary text-3xl"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {item.icon}
                  </span>
                </div>
                <h3 className="font-[var(--font-display)] text-xl font-bold text-on-surface mb-3">
                  {item.title}
                </h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  {item.desc}
                </p>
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
                Ready to find your path?
              </h2>
              <p className="text-white/80 mb-8 max-w-lg mx-auto">
                Take the free assessment and let a MaxRay counsellor help you
                make the best decision of your life.
              </p>
              <Link
                href="/assessment"
                className="inline-flex items-center gap-2 px-10 py-5 bg-white text-secondary font-extrabold rounded-2xl hover:scale-105 transition-all shadow-xl text-lg"
              >
                Start Free Assessment
                <span className="material-symbols-outlined">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
