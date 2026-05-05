import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden px-6 md:px-8 py-24">
      {/* ===== WHITE BACKGROUND ===== */}
      <div className="absolute inset-0 -z-20 bg-white" />

      {/* Extra Layered Background Shapes */}
      <div className="absolute top-[10%] left-[40%] w-24 h-24 bg-tertiary-fixed rounded-full blur-[60px] opacity-20 animate-float" style={{ animationDelay: "-2s" }}></div>
      <div className="absolute top-[40%] right-[10%] w-48 h-48 bg-secondary rounded-full blur-[100px] opacity-10 animate-float"></div>
      <div className="absolute bottom-[20%] left-[45%] w-16 h-16 bg-secondary rounded-full border border-secondary/20 opacity-30 z-0"></div>
      <div className="absolute top-[60%] right-[30%] w-8 h-8 bg-tertiary-fixed rounded-full opacity-40 z-0"></div>
      
      {/* Subtle Grid */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #4b41e1 1.5px, transparent 1.5px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Organic Background Shapes */}
      <div className="absolute top-[15%] right-[5%] w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-secondary/20 rounded-full blur-[100px] opacity-40"></div>
      <div className="absolute -bottom-20 right-[25%] w-[200px] md:w-[400px] h-[200px] md:h-[400px] bg-tertiary-fixed/30 rounded-full blur-[80px] opacity-30"></div>

      <div className="max-w-[1280px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Content Area */}
        <div className="space-y-10 py-12">
          <div className="space-y-6">
            <h1 className="font-[var(--font-display)] text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-[1.1] tracking-tight text-on-surface">
              Confused after 12th? <br/>
              <span className="text-on-surface">Get a <span className="text-secondary italic font-extrabold relative inline-block">data-driven</span></span><br/>
              <span className="text-on-surface-variant font-medium">career roadmap.</span>
            </h1>
          </div>
          <p className="text-lg text-on-surface-variant max-w-lg leading-relaxed">
            Navigate the transition from school to career with expert guidance that understands your unique potential. Our seasoned counsellors help you map your optimal path based on your strengths and goals.
          </p>
          <div className="flex flex-wrap gap-6 items-center pt-2">
            <Link
              href="/assessment"
              className="px-8 py-4 bg-secondary text-white font-bold rounded-xl shadow-lg shadow-secondary/30 hover:-translate-y-1 hover:shadow-xl transition-all flex items-center gap-3"
            >
              Start My Roadmap
              <span className="material-symbols-outlined text-xl">arrow_forward</span>
            </Link>
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {["school", "menu_book", "biotech"].map((icon, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-white bg-secondary-fixed flex items-center justify-center shadow-sm relative z-10"
                  >
                    <span className="material-symbols-outlined text-on-secondary-fixed text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
                      {icon}
                    </span>
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-white bg-on-surface text-white flex items-center justify-center text-[10px] font-bold shadow-sm relative z-10">
                  +2k
                </div>
              </div>
              <span className="text-sm font-semibold text-on-surface-variant">Trusted by 2,000+ students</span>
            </div>
          </div>
        </div>

        {/* Right Visual Area */}
        <div className="relative h-full flex justify-center items-center mt-10 lg:mt-0">
          {/* Decorative Background Shapes */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary-container/20 rounded-full blur-2xl z-0"></div>
          
          {/* Layered Blocks (Mimicking Composition) */}
          {/* Orange Layer Block (Behind) */}
          <div className="absolute w-[115%] h-[115%] bg-orange-500 rounded-[100px] rotate-[10deg] opacity-40 scale-x-110 -right-24 hidden lg:block -z-10"></div>
          
          {/* Main Purple Block */}
          <div className="absolute w-[110%] h-[110%] bg-secondary rounded-[100px] rotate-[15deg] opacity-90 scale-x-110 -right-20 hidden lg:block"></div>
          
          {/* Accompanying shapes */}
          <div className="absolute top-[20%] -left-10 w-20 h-20 bg-tertiary-fixed rounded-full blur-sm opacity-60 animate-float hidden lg:block" style={{ animationDelay: "1s" }}></div>
          <div className="absolute bottom-[10%] left-[10%] w-32 h-12 bg-on-surface/20 rounded-full blur-xl rotate-45 hidden lg:block"></div>
          
          {/* Decorative Geometric Shapes */}
          <div className="absolute top-[5%] right-[5%] z-20 w-16 h-16 flex items-center justify-center glass-card rounded-full shadow-2xl animate-float hidden lg:block" style={{ animationDelay: "0.5s" }}>
            <div className="w-8 h-8 rounded-full border-4 border-secondary/30 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-secondary"></div>
            </div>
          </div>
          <div className="absolute bottom-[12%] left-[12%] z-20 w-16 h-16 flex items-center justify-center glass-card rounded-full shadow-2xl animate-float hidden lg:block" style={{ animationDelay: "2.5s" }}>
            <div className="w-10 h-10 rounded-full border-2 border-tertiary-fixed/40 flex items-center justify-center animate-pulse">
              <div className="w-5 h-5 rounded-full border-4 border-tertiary-fixed"></div>
            </div>
          </div>
          <div className="absolute bottom-[15%] left-[2%] w-6 h-6 bg-secondary-container rounded-full shadow-lg z-30 hidden lg:block"></div>
          
          {/* Main Hero Image (Overlapping shapes) */}
          <div className="relative z-10 w-full max-w-[350px] md:max-w-[500px] overflow-visible mx-auto">
            <img 
              alt="Expert Mentor" 
              className="w-full h-auto drop-shadow-[0_35px_35px_rgba(0,0,0,0.15)] rounded-[40%_60%_70%_30%_/_40%_50%_60%_50%] object-cover aspect-[4/5] bg-white" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJ2b1PH-QbYfe0GDeFPZECDGi6aE60J5UcqbO6DegD-COfbd5gIs-oUZBcMZRBhvi-Iieau5ekaa4aDI7SUBwOaGwfstlVwknOruMSvzqOh32s31wM8x6X0IqdUcHhdCiezbwu3_tZ_Qd_rc3b2AlMVmcmMmqvncju8E5E2B_XjMiwIQwRloKO1QDhi64MmpVlamM56kNdYX1qXwCc5w8RtC4TJ681bGQkSY3pau9xwrI34l-Iv6S2EFoDoqh0IkR4FrgYKQBU6sQ"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
