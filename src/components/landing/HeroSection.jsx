import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden px-6 md:px-8 py-24">
      {/* ===== VIVID BACKGROUND ===== */}
      {/* Animated mesh gradient base */}
      <div
        className="absolute inset-0 -z-20"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 20% 40%, rgba(75, 65, 225, 0.12) 0%, transparent 70%),
            radial-gradient(ellipse 60% 60% at 80% 20%, rgba(111, 251, 190, 0.10) 0%, transparent 60%),
            radial-gradient(ellipse 70% 50% at 60% 80%, rgba(100, 94, 251, 0.08) 0%, transparent 60%),
            radial-gradient(ellipse 40% 40% at 10% 90%, rgba(78, 222, 163, 0.07) 0%, transparent 50%),
            linear-gradient(180deg, #fcf8fa 0%, #f4f0ff 40%, #eef8f4 70%, #fcf8fa 100%)
          `,
        }}
      />

      {/* Animated grain/noise overlay for texture */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: "128px 128px",
        }}
      />

      {/* Animated gradient orbs */}
      <div className="absolute top-[5%] right-[5%] w-[550px] h-[550px] rounded-full bg-gradient-to-br from-secondary-container/30 to-secondary/10 organic-blob-lg animate-float" />
      <div
        className="absolute bottom-[5%] -left-[8%] w-[450px] h-[450px] rounded-full bg-gradient-to-tr from-tertiary-fixed/25 to-tertiary-fixed-dim/10 organic-blob-lg animate-float"
        style={{ animationDelay: "4s", animationDuration: "20s" }}
      />
      <div
        className="absolute top-[40%] left-[35%] w-[350px] h-[350px] rounded-full bg-gradient-to-r from-secondary/8 to-secondary-container/10 organic-blob animate-float"
        style={{ animationDelay: "8s", animationDuration: "25s" }}
      />

      {/* Decorative grid dots */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #4b41e1 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Curved path SVGs */}
      <svg
        className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10 -z-10"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 1440 800"
      >
        <path
          className="animate-draw-path"
          d="M-100 600 C 200 400, 400 700, 700 400 S 1200 100, 1540 300"
          stroke="url(#hero-gradient)"
          strokeWidth="1.5"
        />
        <path
          className="animate-draw-path"
          d="M-50 700 C 300 500, 500 650, 800 350 S 1100 200, 1500 400"
          stroke="url(#hero-gradient)"
          strokeWidth="1"
          opacity="0.5"
          style={{ animationDelay: "0.5s" }}
        />
        <defs>
          <linearGradient id="hero-gradient" x1="0%" x2="100%" y1="0%" y2="0%">
            <stop offset="0%" stopColor="#4b41e1" />
            <stop offset="50%" stopColor="#645efb" />
            <stop offset="100%" stopColor="#4edea3" />
          </linearGradient>
        </defs>
      </svg>

      {/* ===== CONTENT ===== */}
      <div className="max-w-[1280px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Text Content */}
        <div className="lg:col-span-7 space-y-7">
          <div className="inline-flex items-center px-4 py-2 bg-white/50 backdrop-blur-md border border-white/60 rounded-full text-secondary font-semibold text-sm tracking-wide shadow-sm">
            <span
              className="material-symbols-outlined mr-2 text-sm"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              school
            </span>
            FREE CAREER ASSESSMENT
          </div>

          <h1 className="font-[var(--font-display)] text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-[1.1] tracking-tight text-on-surface">
            Confused after 12th?{" "}
            <span className="text-secondary relative inline-block">
              Get Expert Guidance.
              <svg
                className="absolute -bottom-1 left-0 w-full"
                height="8"
                viewBox="0 0 200 8"
              >
                <path
                  className="animate-draw-path"
                  d="M0 5 C 40 2, 80 8, 200 5"
                  fill="none"
                  stroke="#4b41e1"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="text-lg text-on-surface-variant max-w-xl leading-relaxed">
            India & Abroad options — find your path in 5 minutes. Fill a quick
            assessment, get a preview of your best career paths, and talk to an
            expert counsellor who already knows your profile.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/assessment"
              className="group px-8 py-4 bg-secondary text-white font-bold rounded-2xl shadow-lg shadow-secondary/25 hover:shadow-secondary/40 hover:scale-[1.03] active:scale-95 transition-all flex items-center gap-2 text-base"
            >
              Start Free Assessment
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </Link>
            <a
              href="https://wa.me/918493045943"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white/70 backdrop-blur-md border border-white/80 text-on-surface font-bold rounded-2xl hover:bg-white/90 transition-all shadow-sm flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-on-tertiary-container">
                chat
              </span>
              Talk to a Counsellor
            </a>
          </div>

          {/* Social Proof */}
          <div className="flex items-center gap-5 pt-4">
            <div className="flex -space-x-3">
              {["🎓", "📚", "🧑‍🔬"].map((emoji, i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-white bg-secondary-fixed flex items-center justify-center text-base shadow-sm hover:scale-110 transition-transform"
                >
                  {emoji}
                </div>
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-white bg-secondary text-white flex items-center justify-center text-xs font-bold shadow-sm">
                +500
              </div>
            </div>
            <span className="text-sm font-medium text-on-surface-variant">
              Students guided this month
            </span>
          </div>
        </div>

        {/* Right Side Visual */}
        <div className="lg:col-span-5 relative group hidden lg:block">
          <div className="glass-card p-5 rounded-[2rem] shadow-2xl relative z-10 overflow-hidden border border-white/40">
            {/* Career categories grid preview */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: "health_and_safety", label: "Medical", color: "bg-tertiary-fixed/20 text-on-tertiary-container" },
                { icon: "engineering", label: "Engineering", color: "bg-secondary-fixed text-secondary" },
                { icon: "flight_takeoff", label: "Abroad", color: "bg-secondary/10 text-on-secondary-fixed-variant" },
                { icon: "palette", label: "More Paths", color: "bg-primary-fixed text-on-primary-fixed" },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`${item.color} p-5 rounded-2xl flex flex-col items-center gap-2 group-hover:scale-[1.02] transition-transform duration-300`}
                >
                  <span
                    className="material-symbols-outlined text-3xl"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {item.icon}
                  </span>
                  <span className="text-sm font-bold">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 glass-card p-4 rounded-2xl shadow-xl group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-300 border border-white/40">
              <div className="flex items-center gap-3">
                <div className="bg-secondary/10 p-2 rounded-lg">
                  <span
                    className="material-symbols-outlined text-secondary"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    trending_up
                  </span>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant">
                    Assessment
                  </p>
                  <p className="font-bold text-on-surface text-sm">
                    5 min · Free
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
