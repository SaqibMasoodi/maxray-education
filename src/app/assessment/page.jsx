"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  currentStatus: "",
  marks10th: "",
  stream12th: "",
  marks12th: "",
  neetYear: "",
  neetScore: "",
  jeeYear: "",
  jeeScore: "",
  countriesOfInterest: [],
  preferredField: "",
};

const COUNTRIES = ["India", "USA", "UK", "Canada", "Australia", "Germany", "Other"];
const STATUS_OPTIONS = ["In Class 12", "Passed 12th", "Dropper", "Graduate"];
const STREAMS = ["PCB", "PCM", "Commerce", "Arts/Humanities", "Other"];

export default function AssessmentPage() {
  const router = useRouter();
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [activeSection, setActiveSection] = useState(1);

  // Intersection Observer for scroll spy
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(Number(entry.target.id.replace("section-", "")));
          }
        });
      },
      { rootMargin: "-30% 0px -70% 0px" } // Trigger when element hits top 30% of viewport
    );

    [1, 2, 3].forEach((id) => {
      const el = document.getElementById(`section-${id}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Auto-append % to marks fields when user clicks away
  const handleMarksBlur = (e) => {
    const { name, value } = e.target;
    if (value && !value.includes('%')) {
      setFormData((prev) => ({ ...prev, [name]: value.trim() + '%' }));
    }
  };

  const toggleCountry = (country) => {
    setFormData((prev) => {
      const isSelected = prev.countriesOfInterest.includes(country);
      if (isSelected) {
        return {
          ...prev,
          countriesOfInterest: prev.countriesOfInterest.filter((c) => c !== country),
        };
      } else {
        if (prev.countriesOfInterest.length >= 3) return prev;
        return { ...prev, countriesOfInterest: [...prev.countriesOfInterest, country] };
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.name || !formData.email || !formData.phone || !formData.stream12th || !formData.currentStatus) {
      setError("Please fill all the required fields.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (formData.phone.length < 10) {
      setError("Please enter a valid phone number.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setIsSubmitting(true);

    try {
      const appsScriptUrl = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL;
      const leadId = `MR-${Date.now().toString().slice(-6)}`;

      if (appsScriptUrl) {
        await fetch(appsScriptUrl, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            leadId,
            timestamp: new Date().toISOString(),
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            currentStatus: formData.currentStatus,
            marks10th: formData.marks10th,
            stream12th: formData.stream12th,
            marks12th: formData.marks12th,
            examYear: formData.stream12th === "PCB" ? formData.neetYear : formData.stream12th === "PCM" ? formData.jeeYear : "",
            examScore: formData.stream12th === "PCB" ? formData.neetScore : formData.stream12th === "PCM" ? formData.jeeScore : "",
            preferredField: formData.preferredField,
            countriesOfInterest: formData.countriesOfInterest.join(", ")
          }),
        });
      }

      const params = new URLSearchParams({
        leadId,
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        currentStatus: formData.currentStatus,
        marks10th: formData.marks10th,
        stream12th: formData.stream12th,
        marks12th: formData.marks12th,
        examYear: formData.stream12th === 'PCB' ? formData.neetYear : formData.stream12th === 'PCM' ? formData.jeeYear : '',
        examScore: formData.stream12th === 'PCB' ? formData.neetScore : formData.stream12th === 'PCM' ? formData.jeeScore : '',
        preferredField: formData.preferredField,
        countriesOfInterest: formData.countriesOfInterest.join(', '),
      });
      router.push(`/thank-you?${params.toString()}`);
    } catch (err) {
      console.error("Submission Error:", err);
      setError("Something went wrong. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      
      <main className="pt-24 md:pt-32 pb-20 md:pb-32 px-4 md:px-6 max-w-[1200px] mx-auto bg-white min-h-screen">
        <div className="text-center mb-12">
          <div className="text-secondary font-bold tracking-widest text-xs uppercase mb-4">
            Free Profile Evaluation
          </div>
          <h1 className="font-[var(--font-display)] text-3xl md:text-5xl font-extrabold text-on-surface mb-4">
            Let&apos;s build your career roadmap
          </h1>
          <p className="text-on-surface-variant text-lg">
            Tell us about your background, and our expert counsellors will review it within 24 hours.
          </p>
        </div>

        {error && (
          <div className="mb-6 max-w-4xl mx-auto px-5 py-4 bg-error-container text-on-error-container rounded-2xl text-sm font-semibold flex items-center gap-3 shadow-sm border border-error/10 animate-fade-in">
            <span className="material-symbols-outlined text-xl">error</span>
            {error}
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 relative">
          
          {/* Sticky Sidebar Progress */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-32 space-y-6 bg-surface-container-lowest p-6 rounded-3xl border border-outline-variant/30 shadow-sm">
              <h3 className="font-bold text-on-surface text-sm uppercase tracking-widest mb-4">Assessment Steps</h3>
              
              <div className="relative">
                {/* Vertical Line connecting steps */}
                <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-outline-variant/30"></div>
                
                <div className="space-y-8 relative z-10">
                  {[
                    { id: 1, label: "Personal Details" },
                    { id: 2, label: "Academic Background" },
                    { id: 3, label: "Preferences" }
                  ].map((step) => (
                    <div key={step.id} className="flex items-center gap-4 transition-all duration-300">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 shadow-sm ${
                        activeSection === step.id 
                          ? 'bg-secondary text-white scale-110 ring-4 ring-secondary/10' 
                          : activeSection > step.id
                            ? 'bg-secondary/20 text-secondary border border-secondary/30'
                            : 'bg-white border-2 border-outline-variant/30 text-on-surface-variant'
                      }`}>
                        {activeSection > step.id ? <span className="material-symbols-outlined text-sm">check</span> : step.id}
                      </div>
                      <span className={`text-sm font-semibold transition-colors duration-300 ${
                        activeSection === step.id ? 'text-secondary font-bold' : 'text-on-surface-variant'
                      }`}>
                        {step.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Form Content */}
          <div className="flex-grow max-w-3xl">
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* SECTION 1: Personal Details */}
              <div id="section-1" className="glass-card p-6 md:p-8 rounded-[2rem] border border-outline-variant/30 scroll-mt-32">
                <h2 className="font-[var(--font-display)] text-xl font-bold text-on-surface mb-5 flex items-center gap-2">
                  <span className="lg:hidden w-7 h-7 rounded-full bg-secondary/10 text-secondary flex items-center justify-center text-xs">1</span>
                  Personal Details
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-on-surface uppercase tracking-wider">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl border-2 border-outline-variant/30 bg-surface-container-lowest focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all outline-none"
                      placeholder="e.g. Rahul Sharma"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-on-surface uppercase tracking-wider">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl border-2 border-outline-variant/30 bg-surface-container-lowest focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all outline-none"
                      placeholder="name@example.com"
                    />
                  </div>
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-on-surface uppercase tracking-wider">Phone / WhatsApp Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl border-2 border-outline-variant/30 bg-surface-container-lowest focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all outline-none"
                      placeholder="10-digit mobile number"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 2: Academic Background */}
              <div id="section-2" className="glass-card p-6 md:p-8 rounded-[2rem] border border-outline-variant/30 scroll-mt-32">
                <h2 className="font-[var(--font-display)] text-xl font-bold text-on-surface mb-5 flex items-center gap-2">
                  <span className="lg:hidden w-7 h-7 rounded-full bg-secondary/10 text-secondary flex items-center justify-center text-xs">2</span>
                  Academic Background
                </h2>
                
                <div className="space-y-6">
                  {/* Current Status */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-on-surface uppercase tracking-wider">Current Status *</label>
                    <div className="flex flex-wrap gap-2.5">
                      {STATUS_OPTIONS.map((status) => (
                        <button
                          type="button"
                          key={status}
                          onClick={() => setFormData((prev) => ({ ...prev, currentStatus: status }))}
                          className={`px-4 py-2.5 rounded-xl border-2 transition-all font-semibold text-sm
                            ${formData.currentStatus === status 
                              ? 'border-secondary bg-secondary/10 text-secondary' 
                              : 'border-outline-variant/30 hover:border-outline text-on-surface-variant hover:bg-surface-container-lowest'
                            }`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-on-surface uppercase tracking-wider">10th Marks (%) *</label>
                      <input
                        type="text"
                        name="marks10th"
                        required
                        value={formData.marks10th}
                        onChange={handleChange}
                        onBlur={handleMarksBlur}
                        className="w-full px-4 py-3.5 rounded-xl border-2 border-outline-variant/30 bg-surface-container-lowest focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all outline-none"
                        placeholder="e.g. 85"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-on-surface uppercase tracking-wider">12th Marks (%)</label>
                      <input
                        type="text"
                        name="marks12th"
                        value={formData.marks12th}
                        onChange={handleChange}
                        onBlur={handleMarksBlur}
                        className="w-full px-4 py-3.5 rounded-xl border-2 border-outline-variant/30 bg-surface-container-lowest focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all outline-none"
                        placeholder="e.g. 88 (Leave blank if appearing)"
                      />
                    </div>
                  </div>

                  {/* Stream Selection */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-on-surface uppercase tracking-wider">12th Stream *</label>
                    <div className="flex flex-wrap gap-2.5">
                      {STREAMS.map((stream) => (
                        <button
                          type="button"
                          key={stream}
                          onClick={() => setFormData((prev) => ({ ...prev, stream12th: stream }))}
                          className={`px-4 py-2.5 rounded-xl border-2 transition-all font-semibold text-sm
                            ${formData.stream12th === stream 
                              ? 'border-secondary bg-secondary/10 text-secondary' 
                              : 'border-outline-variant/30 hover:border-outline text-on-surface-variant hover:bg-surface-container-lowest'
                            }`}
                        >
                          {stream}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Conditional Exam Fields */}
                  {formData.stream12th === "PCB" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5 bg-tertiary-fixed/30 border border-tertiary-fixed rounded-2xl animate-fade-in">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-on-surface uppercase tracking-wider">Year of appearing in NEET</label>
                        <input
                          type="text"
                          name="neetYear"
                          value={formData.neetYear}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border-2 border-outline-variant/30 bg-white focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all outline-none"
                          placeholder="e.g. 2024"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-on-surface uppercase tracking-wider">NEET Score</label>
                        <input
                          type="text"
                          name="neetScore"
                          value={formData.neetScore}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border-2 border-outline-variant/30 bg-white focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all outline-none"
                          placeholder="e.g. 580"
                        />
                      </div>
                    </div>
                  )}

                  {formData.stream12th === "PCM" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5 bg-secondary-fixed/30 border border-secondary-fixed rounded-2xl animate-fade-in">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-on-surface uppercase tracking-wider">Year of appearing in JEE</label>
                        <input
                          type="text"
                          name="jeeYear"
                          value={formData.jeeYear}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border-2 border-outline-variant/30 bg-white focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all outline-none"
                          placeholder="e.g. 2024"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-on-surface uppercase tracking-wider">JEE Score / Percentile</label>
                        <input
                          type="text"
                          name="jeeScore"
                          value={formData.jeeScore}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border-2 border-outline-variant/30 bg-white focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all outline-none"
                          placeholder="e.g. 95 PR"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* SECTION 3: Preferences */}
              <div id="section-3" className="glass-card p-6 md:p-8 rounded-[2rem] border border-outline-variant/30 scroll-mt-32">
                <h2 className="font-[var(--font-display)] text-xl font-bold text-on-surface mb-5 flex items-center gap-2">
                  <span className="lg:hidden w-7 h-7 rounded-full bg-secondary/10 text-secondary flex items-center justify-center text-xs">3</span>
                  Preferences
                </h2>
                
                <div className="space-y-6">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-on-surface uppercase tracking-wider">Preferred Career Field</label>
                    <input
                      type="text"
                      name="preferredField"
                      value={formData.preferredField}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl border-2 border-outline-variant/30 bg-surface-container-lowest focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all outline-none"
                      placeholder="e.g. Medicine, Engineering, Design, Business"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-on-surface uppercase tracking-wider flex justify-between">
                      <span>Country Preference</span>
                      <span className="text-secondary font-semibold">Max 3 choices</span>
                    </label>
                    <div className="flex flex-wrap gap-2.5">
                      {COUNTRIES.map((country) => {
                        const isSelected = formData.countriesOfInterest.includes(country);
                        const isDisabled = !isSelected && formData.countriesOfInterest.length >= 3;
                        return (
                          <button
                            type="button"
                            key={country}
                            onClick={() => toggleCountry(country)}
                            disabled={isDisabled}
                            className={`px-4 py-2.5 rounded-xl border-2 transition-all font-semibold text-sm flex items-center gap-2
                              ${isSelected 
                                ? 'border-secondary bg-secondary text-white shadow-md' 
                                : 'border-outline-variant/30 hover:border-outline text-on-surface-variant hover:bg-surface-container-lowest'
                              }
                              ${isDisabled ? 'opacity-50 cursor-not-allowed hover:border-outline-variant/30' : ''}
                            `}
                          >
                            {isSelected && <span className="material-symbols-outlined text-[16px]">check</span>}
                            {country}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Action */}
              <div className="text-center pt-6 pb-12">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-12 py-5 bg-secondary text-white rounded-2xl font-extrabold text-lg hover:shadow-[0_20px_50px_-12px_rgba(75,65,225,0.4)] hover:-translate-y-1 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 mx-auto"
                >
                  {isSubmitting ? (
                    <>
                      <span className="animate-spin material-symbols-outlined">
                        progress_activity
                      </span>
                      Submitting Profile...
                    </>
                  ) : (
                    <>
                      Get My Free Career Evaluation
                      <span className="material-symbols-outlined">verified</span>
                    </>
                  )}
                </button>
                <p className="text-on-surface-variant text-xs mt-4 max-w-sm mx-auto">
                  Your information is secure and will only be used to provide career guidance.
                </p>
              </div>

            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
