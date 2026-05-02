"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { careerPaths } from "@/data/careerPaths";

function ThankYouContent() {
  const searchParams = useSearchParams();
  const name = searchParams.get("name") || "Student";
  const goal = searchParams.get("goal") || "Not Sure";
  const phone = searchParams.get("phone") || "";

  const getPathCards = () => {
    if (goal === "NEET") return [careerPaths.neet];
    if (goal === "JEE") return [careerPaths.jee];
    if (goal === "Study Abroad") return [careerPaths.abroad];
    return [careerPaths.neet, careerPaths.jee, careerPaths.abroad];
  };
  const paths = getPathCards();

  return (
    <main className="pt-24 pb-20 px-6 max-w-[1280px] mx-auto mesh-bg min-h-screen">
      {/* Blobs */}
      <div className="fixed top-[15%] left-[-10%] w-[40vw] h-[40vw] bg-secondary/8 rounded-full organic-blob-lg pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-5%] w-[30vw] h-[30vw] bg-tertiary-fixed/8 rounded-full organic-blob pointer-events-none" />

      {/* Confirmation Banner */}
      <div className="text-center mb-16 animate-slide-in-up">
        <div className="inline-flex items-center gap-2 px-5 py-2 bg-tertiary-fixed/15 text-on-tertiary-container rounded-full text-sm font-bold mb-6">
          <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
          Profile Submitted Successfully
        </div>
        <h1 className="font-[var(--font-display)] text-[clamp(2rem,5vw,3.5rem)] font-extrabold text-on-surface leading-tight mb-4">
          Your profile is ready, {name}!
        </h1>
        <p className="text-on-surface-variant text-lg max-w-2xl mx-auto mb-6">
          A MaxRay counsellor will review your full profile and call you within <strong className="text-on-surface">24 hours</strong>
          {phone && <> on <strong className="text-on-surface">{phone}</strong></>}.
        </p>
        <a href="https://wa.me/918493045943" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-on-tertiary-container text-white font-bold rounded-xl hover:scale-105 transition-all shadow-lg">
          <span className="material-symbols-outlined">chat</span>
          Chat with us on WhatsApp
        </a>
      </div>

      {/* Path Preview */}
      <div className="mb-16">
        <h2 className="font-[var(--font-display)] text-2xl font-bold text-on-surface text-center mb-8">
          {goal === "Not Sure" ? "Here are some paths we can explore together" : "Your path preview"}
        </h2>
        <div className={`grid gap-6 ${paths.length === 1 ? "max-w-2xl mx-auto" : "grid-cols-1 md:grid-cols-3"}`}>
          {paths.map((path) => (
            <div key={path.id} className="glass-card glass-card-hover p-8 rounded-3xl relative overflow-hidden">
              <div className="relative z-10">
                <div className={`w-14 h-14 rounded-2xl bg-${path.bgColor}/20 flex items-center justify-center mb-5`}>
                  <span className={`material-symbols-outlined text-${path.color} text-3xl`} style={{ fontVariationSettings: "'FILL' 1" }}>{path.icon}</span>
                </div>
                <h3 className="font-[var(--font-display)] text-xl font-bold text-on-surface mb-2">{path.title}</h3>
                <p className="text-on-surface-variant text-sm mb-4">{path.subtitle}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {path.examples.slice(0, 3).map((ex) => (
                    <span key={ex} className="px-3 py-1 bg-surface-container-high text-on-surface-variant rounded-full text-xs font-semibold">{ex}</span>
                  ))}
                </div>
                <div className="flex gap-4 text-xs font-bold text-on-surface-variant">
                  {Object.entries(path.stats).map(([key, val]) => (
                    <div key={key} className="text-center">
                      <div className="text-on-surface text-sm font-extrabold">{val}</div>
                      <div className="uppercase tracking-widest">{key}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* What Happens Next */}
      <div className="glass-card p-10 rounded-3xl max-w-3xl mx-auto">
        <h3 className="font-[var(--font-display)] text-xl font-bold text-on-surface mb-6 text-center">What happens next?</h3>
        <div className="space-y-4">
          {[
            { icon: "visibility", text: "Your counsellor reviews your complete profile" },
            { icon: "call", text: "You receive a call within 24 hours" },
            { icon: "map", text: "Together, you build a personalised career roadmap" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 p-4 bg-surface-container-low/50 rounded-2xl">
              <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>{item.icon}</span>
              </div>
              <p className="text-on-surface font-medium text-sm">{item.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/" className="text-secondary font-bold text-sm hover:underline underline-offset-4">← Back to Home</Link>
        </div>
      </div>
    </main>
  );
}

export default function ThankYouPage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<div className="min-h-screen pt-24 flex items-center justify-center"><span className="animate-spin material-symbols-outlined text-secondary text-4xl">progress_activity</span></div>}>
        <ThankYouContent />
      </Suspense>
      <Footer />
    </>
  );
}
