import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";

export const metadata = {
  title: "Success Stories — MaxRay Education",
  description:
    "Read how MaxRay Education helped students find clarity, secure admissions, and launch their careers after 12th.",
};

const stories = [
  {
    name: "Priya Sharma",
    location: "New Delhi",
    stream: "PCB · Class 12",
    path: "MBBS in Italy",
    text: "I was completely lost between NEET and studying abroad. MaxRay helped me see all my options clearly. The counsellor already knew my profile before calling — that blew my mind! Now I'm studying medicine in Italy on a partial scholarship.",
    icon: "science",
    highlight: "Got MBBS seat in Italy with 30% scholarship",
  },
  {
    name: "Arjun Kapoor",
    location: "Pune",
    stream: "Dropper · JEE",
    path: "B.Tech at NIT Trichy",
    text: "After my first failed JEE attempt, I didn't know if I should try again or switch to something else. MaxRay's assessment showed I had strong engineering aptitude but needed a different prep strategy. That clarity changed everything.",
    icon: "computer",
    highlight: "Cracked JEE Mains with AIR 8,200 on second attempt",
  },
  {
    name: "Sneha Reddy",
    location: "Hyderabad",
    stream: "Commerce · Passed 12th",
    path: "B.Des at NID",
    text: "Everyone assumed I'd do B.Com, but the assessment showed I had strong design aptitude. The counsellor helped me build a portfolio in 3 months. Now I'm at NID. Thank you MaxRay!",
    icon: "palette",
    highlight: "Discovered design aptitude, now at NID Ahmedabad",
  },
  {
    name: "Rohan Mehta",
    location: "Mumbai",
    stream: "PCM · Class 12",
    path: "CS at University of Toronto",
    text: "I always wanted to study in Canada but had no idea where to start. MaxRay handled everything — from shortlisting universities to my visa interview prep. I got into UofT with a $5,000 entrance scholarship.",
    icon: "public",
    highlight: "Admitted to UofT with $5,000 scholarship",
  },
  {
    name: "Ananya Gupta",
    location: "Jaipur",
    stream: "PCB · NEET Aspirant",
    path: "MBBS in Georgia",
    text: "My NEET score wasn't enough for a government seat in India. MaxRay showed me affordable MBBS options abroad that I didn't even know existed. The entire process — from application to visa — was handled seamlessly.",
    icon: "stethoscope",
    highlight: "MBBS abroad at ₹18L total, NMC approved college",
  },
  {
    name: "Vikram Singh",
    location: "Chandigarh",
    stream: "Commerce · Passed 12th",
    path: "BBA at OP Jindal",
    text: "I thought my only option was B.Com from a local college. The MaxRay assessment revealed I had strong leadership and business aptitude. They guided me through the JIPMAT prep and I made it to Jindal.",
    icon: "leaderboard",
    highlight: "From local B.Com to OP Jindal Global University",
  },
];

export default function TestimonialsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20 mesh-bg min-h-screen">
        {/* Hero */}
        <section className="px-6 md:px-8 max-w-[1280px] mx-auto mb-20">
          <div className="text-center max-w-3xl mx-auto">
            <div className="text-secondary font-bold tracking-widest text-xs uppercase mb-4">
              Success Stories
            </div>
            <h1 className="font-[var(--font-display)] text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-tight text-on-surface mb-6">
              Real students. Real results.
            </h1>
            <p className="text-on-surface-variant text-lg leading-relaxed">
              Every student has a unique story. Here&apos;s how MaxRay helped them go
              from confused to confident — and land in their dream institutions.
            </p>
          </div>
        </section>

        {/* Stories Grid */}
        <section className="px-6 md:px-8 max-w-[1280px] mx-auto mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {stories.map((s) => (
              <div
                key={s.name}
                className="glass-card glass-card-hover p-8 md:p-10 rounded-3xl relative overflow-hidden"
              >
                {/* Quote bg */}
                <span className="material-symbols-outlined text-secondary/10 text-[80px] absolute -top-2 -right-2 pointer-events-none">
                  format_quote
                </span>

                {/* Highlight badge */}
                <div className="inline-flex items-center px-3 py-1.5 bg-secondary/10 text-secondary rounded-full text-xs font-bold mb-6">
                  <span
                    className="material-symbols-outlined text-sm mr-1.5"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    verified
                  </span>
                  {s.highlight}
                </div>

                {/* Quote */}
                <p className="text-on-surface-variant leading-relaxed mb-8 relative z-10 italic text-[15px]">
                  &ldquo;{s.text}&rdquo;
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-secondary-fixed flex items-center justify-center shadow-sm">
                      <span className="material-symbols-outlined text-secondary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                        {s.icon}
                      </span>
                    </div>
                    <div>
                      <p className="font-bold text-on-surface">{s.name}</p>
                      <p className="text-xs text-on-surface-variant">
                        {s.stream} · {s.location}
                      </p>
                    </div>
                  </div>
                  <div className="text-right hidden sm:block">
                    <p className="text-xs font-bold text-secondary uppercase tracking-wide">
                      Path
                    </p>
                    <p className="text-sm font-semibold text-on-surface">
                      {s.path}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Stats Bar */}
        <section className="px-6 md:px-8 max-w-[1280px] mx-auto mb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { val: "5,000+", label: "Students Guided" },
              { val: "100%", label: "Offer Letter Rate" },
              { val: "98%", label: "SOP Acceptance" },
              { val: "25+", label: "Countries Covered" },
            ].map((s) => (
              <div key={s.label} className="glass-card p-6 rounded-2xl text-center">
                <div className="text-2xl font-extrabold text-secondary mb-1">{s.val}</div>
                <div className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant">
                  {s.label}
                </div>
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
                Write your own success story
              </h2>
              <p className="text-white/80 mb-8 max-w-lg mx-auto">
                Take the free assessment. A MaxRay counsellor will review your
                profile and call you within 24 hours.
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
