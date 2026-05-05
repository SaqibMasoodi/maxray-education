"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { careerPaths } from "@/data/careerPaths";

/**
 * Generates a styled HTML string identical to the one used in the Google Apps Script email PDF.
 * This ensures the downloaded PDF matches the emailed PDF exactly.
 */
function generatePdfHtml({ leadId, name, email, phone, currentStatus, stream12th, marks10th, marks12th, examYear, examScore, preferredField, countriesOfInterest }) {
  const examLabel = stream12th === "PCB" ? "NEET" : stream12th === "PCM" ? "JEE" : null;
  const today = new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });

  return `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif; color: #1c1b1f; background: #ffffff; }
  .page { max-width: 720px; margin: 0 auto; padding: 48px 40px; }
  .header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 3px solid #4b41e1; padding-bottom: 20px; margin-bottom: 32px; }
  .brand-name { font-size: 28px; font-weight: 800; color: #4b41e1; letter-spacing: -0.5px; }
  .brand-sub { color: #49454f; font-size: 13px; margin-top: 4px; }
  .header-right { text-align: right; }
  .header-right .lead-id { font-weight: 700; font-size: 14px; color: #4b41e1; }
  .header-right .date { font-size: 12px; color: #79747e; }
  .section-title { font-size: 16px; font-weight: 700; color: #4b41e1; margin-bottom: 16px; text-transform: uppercase; letter-spacing: 1px; border-left: 4px solid #4b41e1; padding-left: 12px; }
  .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0; margin-bottom: 32px; border: 1px solid #e6e0e9; border-radius: 12px; overflow: hidden; }
  .info-cell { padding: 14px 18px; border-bottom: 1px solid #e6e0e9; }
  .info-cell:nth-child(odd) { border-right: 1px solid #e6e0e9; }
  .info-cell:nth-child(n+${examLabel ? '13' : '11'}) { border-bottom: none; }
  .info-label { font-size: 10px; text-transform: uppercase; letter-spacing: 1.5px; font-weight: 700; color: #79747e; margin-bottom: 4px; }
  .info-value { font-size: 15px; font-weight: 600; color: #1c1b1f; }
  .info-cell.full { grid-column: 1 / -1; border-right: none; }
  .steps-section { margin-bottom: 32px; }
  .steps-list { list-style: none; counter-reset: step-counter; }
  .steps-list li { counter-increment: step-counter; padding: 14px 18px 14px 60px; position: relative; font-size: 14px; color: #49454f; border-bottom: 1px solid #f3f0f2; }
  .steps-list li::before { content: counter(step-counter); position: absolute; left: 16px; top: 50%; transform: translateY(-50%); width: 28px; height: 28px; background: #4b41e1; color: #fff; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 13px; text-align: center; line-height: 28px; }
  .steps-list li:last-child { border-bottom: none; }
  .footer { margin-top: 40px; padding: 24px; background: #f3f0f2; border-radius: 12px; text-align: center; }
  .footer p { font-size: 11px; color: #79747e; line-height: 1.8; }
  .footer .brand { font-weight: 700; color: #4b41e1; }
  .confidential { text-align: center; margin-top: 16px; font-size: 10px; color: #aeaaae; text-transform: uppercase; letter-spacing: 2px; }
</style>
</head>
<body>
<div class="page">
  <div class="header">
    <div>
      <div class="brand-name">MaxRay Education</div>
      <div class="brand-sub">Career Assessment Report</div>
    </div>
    <div class="header-right">
      <div class="lead-id">${leadId}</div>
      <div class="date">${today}</div>
    </div>
  </div>

  <div class="section-title">Student Profile</div>
  <div class="info-grid">
    <div class="info-cell">
      <div class="info-label">Full Name</div>
      <div class="info-value">${name || '—'}</div>
    </div>
    <div class="info-cell">
      <div class="info-label">Email</div>
      <div class="info-value">${email || '—'}</div>
    </div>
    <div class="info-cell">
      <div class="info-label">Phone / WhatsApp</div>
      <div class="info-value">${phone || '—'}</div>
    </div>
    <div class="info-cell">
      <div class="info-label">Current Status</div>
      <div class="info-value">${currentStatus || '—'}</div>
    </div>
  </div>

  <div class="section-title">Academic Details</div>
  <div class="info-grid">
    <div class="info-cell">
      <div class="info-label">10th Marks</div>
      <div class="info-value">${marks10th || '—'}</div>
    </div>
    <div class="info-cell">
      <div class="info-label">12th Stream</div>
      <div class="info-value">${stream12th || '—'}</div>
    </div>
    <div class="info-cell">
      <div class="info-label">12th Marks</div>
      <div class="info-value">${marks12th || 'Appearing'}</div>
    </div>
    ${examLabel ? `
    <div class="info-cell">
      <div class="info-label">${examLabel} Year</div>
      <div class="info-value">${examYear || '—'}</div>
    </div>
    <div class="info-cell full">
      <div class="info-label">${examLabel} Score</div>
      <div class="info-value">${examScore || '—'}</div>
    </div>
    ` : `
    <div class="info-cell">
      <div class="info-label">Entrance Exam</div>
      <div class="info-value">N/A</div>
    </div>
    `}
  </div>

  <div class="section-title">Preferences</div>
  <div class="info-grid">
    <div class="info-cell">
      <div class="info-label">Preferred Career Field</div>
      <div class="info-value">${preferredField || 'Not Specified'}</div>
    </div>
    <div class="info-cell">
      <div class="info-label">Country Preference</div>
      <div class="info-value">${countriesOfInterest || 'Not Specified'}</div>
    </div>
  </div>

  <div class="steps-section">
    <div class="section-title">What Happens Next</div>
    <ol class="steps-list">
      <li>Your profile is now under review by a MaxRay senior counsellor.</li>
      <li>You will receive a call within 24 hours to discuss your career roadmap.</li>
      <li>Please keep your original marksheets ready for the consultation.</li>
      <li>After the call, you will receive a detailed, personalised action plan via email.</li>
    </ol>
  </div>

  <div class="footer">
    <p>This is a preliminary report based on your self-reported assessment inputs.</p>
    <p>For a comprehensive evaluation, a personal consultation is recommended.</p>
    <p style="margin-top: 12px;">&copy; ${new Date().getFullYear()} <span class="brand">MaxRay Education</span> &middot; career.maxray@gmail.com</p>
  </div>
  <div class="confidential">Confidential &mdash; For Student Use Only</div>
</div>
</body>
</html>`;
}

function ThankYouContent() {
  const searchParams = useSearchParams();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const leadId = searchParams.get("leadId") || "MR-XXXXXX";
  const name = searchParams.get("name") || "Student";
  const phone = searchParams.get("phone") || "";
  const email = searchParams.get("email") || "";
  const currentStatus = searchParams.get("currentStatus") || "";
  const marks10th = searchParams.get("marks10th") || "";
  const stream12th = searchParams.get("stream12th") || "";
  const marks12th = searchParams.get("marks12th") || "";
  const examYear = searchParams.get("examYear") || "";
  const examScore = searchParams.get("examScore") || "";
  const preferredField = searchParams.get("preferredField") || "";
  const countriesOfInterest = searchParams.get("countriesOfInterest") || "";

  const profileData = { leadId, name, email, phone, currentStatus, stream12th, marks10th, marks12th, examYear, examScore, preferredField, countriesOfInterest };

  const whatsappMessage = encodeURIComponent(
    `Hi MaxRay Education, I just completed my career assessment.\n\n` +
    `📌 *Lead ID:* ${leadId}\n` +
    `👤 *Name:* ${name}\n` +
    `📚 *Stream:* ${stream12th}\n` +
    `🎯 *Goal:* ${preferredField}\n\n` +
    `I'd like to discuss my career roadmap.`
  );

  const handleDownloadPdf = () => {
    const htmlContent = generatePdfHtml(profileData);
    const printWindow = window.open('', '_blank', 'width=800,height=1100');
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    // Give it a moment to render, then trigger print (Save as PDF)
    setTimeout(() => {
      printWindow.print();
    }, 400);
  };

  // Determine relevant career path cards based on stream
  const getPathCards = () => {
    if (stream12th === "PCB") return [careerPaths.neet];
    if (stream12th === "PCM") return [careerPaths.jee];
    if (countriesOfInterest && countriesOfInterest.toLowerCase() !== "india") return [careerPaths.abroad];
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
      <div className="text-center mb-16 animate-slide-in-up">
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
            href={`https://wa.me/919810906692?text=${whatsappMessage}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-on-tertiary-container text-white font-bold rounded-2xl hover:scale-105 transition-all shadow-xl"
          >
            <span className="material-symbols-outlined">chat</span>
            Discuss on WhatsApp
          </a>
          <button 
            onClick={handleDownloadPdf}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border-2 border-outline-variant/30 text-on-surface font-bold rounded-2xl hover:bg-surface-container-low transition-all"
          >
            <span className="material-symbols-outlined">download</span>
            Download Profile PDF
          </button>
        </div>
        <p className="mt-4 text-sm text-on-surface-variant italic">
          A copy of your full report has also been sent to <span className="font-bold text-on-surface">{email}</span>
        </p>
      </div>

      {/* Summary Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16 relative z-10">
        <div className="lg:col-span-2 space-y-8">
          <div className="glass-card p-8 rounded-[2.5rem] border border-outline-variant/10">
            <h2 className="font-[var(--font-display)] text-2xl font-bold text-on-surface mb-6">Profile Summary</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {[
                { label: "Full Name", value: name, icon: "person" },
                { label: "Stream", value: stream12th || "General", icon: "school" },
                { label: "Current Status", value: currentStatus, icon: "assignment_ind" },
                { label: "10th Marks", value: marks10th, icon: "grade" },
                { label: "12th Marks", value: marks12th || "Appearing", icon: "grade" },
                { label: "Preferred Field", value: preferredField || "Not specified", icon: "target" },
                { label: "Countries", value: countriesOfInterest || "Not specified", icon: "flight_takeoff" },
                { label: "Contact", value: phone, icon: "call" },
                { label: "Email", value: email, icon: "mail" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant mb-1">{item.label}</p>
                  <p className="font-bold text-on-surface flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-secondary">{item.icon}</span>
                    {item.value || "—"}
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
        <div className="space-y-6">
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
