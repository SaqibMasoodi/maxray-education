"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { careerPaths } from "@/data/careerPaths";

function ThankYouContent() {
  const searchParams = useSearchParams();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const leadId = searchParams.get("leadId") || "MR-XXXXXX";
  const name = searchParams.get("name") || "Student";
  const goal = searchParams.get("goal") || "Not Sure";
  const phone = searchParams.get("phone") || "";
  const stream = searchParams.get("stream") || "General";
  const email = searchParams.get("email") || "";

  const whatsappMessage = encodeURIComponent(
    `Hi MaxRay Education, I just completed my career assessment.\n\n` +
    `📌 *Lead ID:* ${leadId}\n` +
    `👤 *Name:* ${name}\n` +
    `📚 *Stream:* ${stream}\n` +
    `🎯 *Goal:* ${goal}\n\n` +
    `I'd like to discuss my career roadmap.`
  );

  const getPathCards = () => {
    if (goal === "NEET") return [careerPaths.neet];
    if (goal === "JEE") return [careerPaths.jee];
    if (goal === "Study Abroad") return [careerPaths.abroad];
    return [careerPaths.neet, careerPaths.jee, careerPaths.abroad];
  };
  const paths = getPathCards();

  if (!mounted) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center bg-white">
        <span className="animate-spin material-symbols-outlined text-secondary text-4xl">progress_activity</span>
      </div>
    );
  }

  return (
    <main className="pt-24 pb-20 px-6 max-w-[1280px] mx-auto bg-white min-h-screen">
      {/* Decorative Blobs */}
      <div className="fixed top-[15%] left-[-10%] w-[40vw] h-[40vw] bg-secondary/5 rounded-full organic-blob-lg pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-5%] w-[30vw] h-[30vw] bg-tertiary-fixed/5 rounded-full organic-blob pointer-events-none" />

      {/* Confirmation Header */}
      <div className="text-center mb-16 animate-slide-in-up print:hidden">
        <div className="inline-flex items-center gap-2 px-5 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-bold mb-6">
          <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
          Lead ID: {leadId}
        </div>
        <h1 className="font-[var(--font-display)] text-[clamp(2rem,5vw,3.5rem)] font-extrabold text-on-surface leading-tight mb-4">
          Great job, {name}!
        </h1>
        <p className="text-on-surface-variant text-lg max-w-2xl mx-auto mb-10">
          Your preliminary career profile has been generated. A MaxRay counsellor will review your data and call you within <strong className="text-on-surface">24 hours</strong>.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href={`https://wa.me/918493045943?text=${whatsappMessage}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-on-tertiary-container text-white font-bold rounded-2xl hover:scale-105 transition-all shadow-xl"
          >
            <span className="material-symbols-outlined">chat</span>
            Discuss on WhatsApp
          </a>
          <button 
            onClick={() => window.print()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border-2 border-outline-variant/30 text-on-surface font-bold rounded-2xl hover:bg-surface-container-low transition-all"
          >
            <span className="material-symbols-outlined">download</span>
            Download Profile
          </button>
        </div>
        <p className="mt-4 text-sm text-on-surface-variant italic">
          A copy of your full report has also been sent to <span className="font-bold text-on-surface">{email}</span>
        </p>
      </div>

      {/* Printable Report Header (Hidden on screen) */}
      <div className="hidden print:block mb-10 border-b-2 border-secondary pb-6">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-secondary">MaxRay Education</h1>
            <p className="text-on-surface-variant">Career Assessment Report</p>
          </div>
          <div className="text-right">
            <p className="font-bold">ID: {leadId}</p>
            <p className="text-sm">{new Date().toLocaleDateString()}</p>
          </div>
        </div>
      </div>

      {/* Summary Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16 relative z-10">
        <div className="lg:col-span-2 space-y-8">
          <div className="glass-card p-8 rounded-[2.5rem] border border-outline-variant/10">
            <h2 className="font-[var(--font-display)] text-2xl font-bold text-on-surface mb-6">Profile Summary</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {[
                { label: "Full Name", value: name, icon: "person" },
                { label: "Academic Stream", value: stream, icon: "school" },
                { label: "Primary Goal", value: goal, icon: "target" },
                { label: "Contact", value: phone, icon: "call" },
                { label: "Email", value: email, icon: "mail" },
                { label: "Status", value: "Verified", icon: "verified" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant mb-1">{item.label}</p>
                  <p className="font-bold text-on-surface flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-secondary">{item.icon}</span>
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-16">
            <h2 className="font-[var(--font-display)] text-2xl font-bold text-on-surface mb-8">Your path preview</h2>
            <div className={`grid gap-6 ${paths.length === 1 ? "" : "grid-cols-1 md:grid-cols-2"}`}>
              {paths.map((path) => (
                <div key={path.id} className="glass-card p-8 rounded-3xl border border-outline-variant/10 relative overflow-hidden">
                  <div className="relative z-10">
                    <div className={`w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mb-5`}>
                      <span className={`material-symbols-outlined text-secondary text-3xl`} style={{ fontVariationSettings: "'FILL' 1" }}>{path.icon}</span>
                    </div>
                    <h3 className="font-[var(--font-display)] text-xl font-bold text-on-surface mb-2">{path.title}</h3>
                    <p className="text-on-surface-variant text-sm mb-4 leading-relaxed">{path.description}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {path.examples.map((ex) => (
                        <span key={ex} className="px-3 py-1 bg-secondary-fixed text-on-secondary-fixed rounded-full text-[10px] font-bold uppercase tracking-tight">{ex}</span>
                      ))}
                    </div>
                    <div className="flex gap-6 text-[10px] font-bold text-on-surface-variant border-t border-outline-variant/10 pt-4">
                      {Object.entries(path.stats).map(([key, val]) => (
                        <div key={key}>
                          <div className="text-on-surface text-sm font-extrabold">{val}</div>
                          <div className="uppercase tracking-widest opacity-60">{key}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar: Next Steps */}
        <div className="space-y-6 print:hidden">
          <div className="glass-card p-8 rounded-[2.5rem] bg-secondary text-white border-none shadow-xl shadow-secondary/20">
            <h3 className="font-[var(--font-display)] text-xl font-bold mb-6">Next Steps</h3>
            <div className="space-y-6">
              {[
                { icon: "clinical_notes", text: "Report sent to your email" },
                { icon: "person_search", text: "Expert matching in progress" },
                { icon: "call", text: "Personal roadmap call" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>{item.icon}</span>
                  </div>
                  <p className="font-bold text-sm leading-tight">{item.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 pt-6 border-t border-white/20 text-center">
               <p className="text-white/70 text-xs mb-4">Counsellor will call between 10 AM - 7 PM</p>
               <Link href="/" className="text-white font-bold text-sm hover:underline underline-offset-4 inline-flex items-center gap-2">
                 <span className="material-symbols-outlined text-sm">home</span>
                 Back to Home
               </Link>
            </div>
          </div>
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
