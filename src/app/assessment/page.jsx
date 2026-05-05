"use client";

import { useState, useMemo } from "react";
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

  // Handle simple input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle multi-select for countries
  const toggleCountry = (country) => {
    setFormData((prev) => {
      const isSelected = prev.countriesOfInterest.includes(country);
      if (isSelected) {
        return {
          ...prev,
          countriesOfInterest: prev.countriesOfInterest.filter((c) => c !== country),
        };
      } else {
        if (prev.countriesOfInterest.length >= 3) {
          return prev; // Max 3 choices
        }
        return {
          ...prev,
          countriesOfInterest: [...prev.countriesOfInterest, country],
        };
      }
    });
  };

  // Calculate progress based on filled fields
  const calculateProgress = useMemo(() => {
    const fields = [
      formData.name,
      formData.email,
      formData.phone,
      formData.currentStatus,
      formData.marks10th,
      formData.stream12th,
      formData.marks12th,
      formData.preferredField,
    ];

    let filledCount = fields.filter((f) => String(f).trim() !== "").length;
    let totalFields = fields.length;

    // Conditionally add exam fields
    if (formData.stream12th === "PCB") {
      totalFields += 2;
      if (formData.neetYear) filledCount++;
      if (formData.neetScore) filledCount++;
    } else if (formData.stream12th === "PCM") {
      totalFields += 2;
      if (formData.jeeYear) filledCount++;
      if (formData.jeeScore) filledCount++;
    }

    return Math.round((filledCount / totalFields) * 100);
  }, [formData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Basic Validation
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
        // We temporarily map the new fields to the old Google Sheet structure just for testing.
        // We will update the Google Script and Sheet structure next!
        await fetch(appsScriptUrl, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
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
      
      {/* Sticky Progress Bar */}
      <div className="fixed top-[80px] left-0 w-full h-1.5 bg-surface-container-highest z-40">
        <div 
          className="h-full bg-secondary transition-all duration-500 ease-out"
          style={{ width: `${calculateProgress}%` }}
        />
      </div>

      <main className="pt-32 pb-32 px-6 max-w-4xl mx-auto bg-white min-h-screen">
        <div className="text-center mb-12">
          <div className="text-secondary font-bold tracking-widest text-xs uppercase mb-4">
            Free Profile Evaluation
          </div>
          <h1 className="font-[var(--font-display)] text-3xl md:text-5xl font-extrabold text-on-surface mb-4">
            Let&apos;s build your career roadmap
          </h1>
          <p className="text-on-surface-variant text-lg">
            Tell us about your background and goals, and our expert counsellors will review it within 24 hours.
          </p>
        </div>

        {error && (
          <div className="mb-8 px-5 py-4 bg-error-container text-on-error-container rounded-2xl text-sm font-semibold flex items-center gap-3 shadow-sm border border-error/10 animate-fade-in">
            <span className="material-symbols-outlined text-xl">error</span>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-12">
          
          {/* SECTION 1: Personal Details */}
          <div className="glass-card p-8 md:p-12 rounded-3xl">
            <h2 className="font-[var(--font-display)] text-2xl font-bold text-on-surface mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center text-sm">1</span>
              Personal Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-on-surface">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-5 py-4 rounded-xl border-2 border-outline-variant/30 bg-surface-container-lowest focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all outline-none"
                  placeholder="e.g. Rahul Sharma"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-on-surface">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-5 py-4 rounded-xl border-2 border-outline-variant/30 bg-surface-container-lowest focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all outline-none"
                  placeholder="name@example.com"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-bold text-on-surface">Phone / WhatsApp Number *</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-5 py-4 rounded-xl border-2 border-outline-variant/30 bg-surface-container-lowest focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all outline-none"
                  placeholder="10-digit mobile number"
                />
              </div>
            </div>
          </div>

          {/* SECTION 2: Academic Background */}
          <div className="glass-card p-8 md:p-12 rounded-3xl">
            <h2 className="font-[var(--font-display)] text-2xl font-bold text-on-surface mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center text-sm">2</span>
              Academic Background
            </h2>
            
            <div className="space-y-8">
              {/* Current Status */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-on-surface">Current Status *</label>
                <div className="flex flex-wrap gap-3">
                  {STATUS_OPTIONS.map((status) => (
                    <button
                      type="button"
                      key={status}
                      onClick={() => setFormData((prev) => ({ ...prev, currentStatus: status }))}
                      className={`px-5 py-3 rounded-xl border-2 transition-all font-semibold text-sm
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-on-surface">10th Marks (%) *</label>
                  <input
                    type="text"
                    name="marks10th"
                    required
                    value={formData.marks10th}
                    onChange={handleChange}
                    className="w-full px-5 py-4 rounded-xl border-2 border-outline-variant/30 bg-surface-container-lowest focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all outline-none"
                    placeholder="e.g. 85%"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-on-surface">12th Marks (%)</label>
                  <input
                    type="text"
                    name="marks12th"
                    value={formData.marks12th}
                    onChange={handleChange}
                    className="w-full px-5 py-4 rounded-xl border-2 border-outline-variant/30 bg-surface-container-lowest focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all outline-none"
                    placeholder="e.g. 88% (Leave blank if appearing)"
                  />
                </div>
              </div>

              {/* Stream Selection */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-on-surface">12th Stream *</label>
                <div className="flex flex-wrap gap-3">
                  {STREAMS.map((stream) => (
                    <button
                      type="button"
                      key={stream}
                      onClick={() => setFormData((prev) => ({ ...prev, stream12th: stream }))}
                      className={`px-5 py-3 rounded-xl border-2 transition-all font-semibold text-sm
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-tertiary-fixed/30 border border-tertiary-fixed rounded-2xl animate-fade-in">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-on-surface">Year of appearing in NEET</label>
                    <input
                      type="text"
                      name="neetYear"
                      value={formData.neetYear}
                      onChange={handleChange}
                      className="w-full px-5 py-3 rounded-xl border-2 border-outline-variant/30 bg-white focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all outline-none"
                      placeholder="e.g. 2024"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-on-surface">NEET Score (Expected/Actual)</label>
                    <input
                      type="text"
                      name="neetScore"
                      value={formData.neetScore}
                      onChange={handleChange}
                      className="w-full px-5 py-3 rounded-xl border-2 border-outline-variant/30 bg-white focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all outline-none"
                      placeholder="e.g. 580"
                    />
                  </div>
                </div>
              )}

              {formData.stream12th === "PCM" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-secondary-fixed/30 border border-secondary-fixed rounded-2xl animate-fade-in">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-on-surface">Year of appearing in JEE</label>
                    <input
                      type="text"
                      name="jeeYear"
                      value={formData.jeeYear}
                      onChange={handleChange}
                      className="w-full px-5 py-3 rounded-xl border-2 border-outline-variant/30 bg-white focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all outline-none"
                      placeholder="e.g. 2024"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-on-surface">JEE Score / Percentile</label>
                    <input
                      type="text"
                      name="jeeScore"
                      value={formData.jeeScore}
                      onChange={handleChange}
                      className="w-full px-5 py-3 rounded-xl border-2 border-outline-variant/30 bg-white focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all outline-none"
                      placeholder="e.g. 95 PR"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* SECTION 3: Preferences */}
          <div className="glass-card p-8 md:p-12 rounded-3xl">
            <h2 className="font-[var(--font-display)] text-2xl font-bold text-on-surface mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center text-sm">3</span>
              Preferences
            </h2>
            
            <div className="space-y-8">
              <div className="space-y-2">
                <label className="text-sm font-bold text-on-surface">Preferred Career Field</label>
                <input
                  type="text"
                  name="preferredField"
                  value={formData.preferredField}
                  onChange={handleChange}
                  className="w-full px-5 py-4 rounded-xl border-2 border-outline-variant/30 bg-surface-container-lowest focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all outline-none"
                  placeholder="e.g. Medicine, Engineering, Design, Business"
                />
              </div>

              <div className="space-y-3">
                <label className="text-sm font-bold text-on-surface flex justify-between">
                  <span>Country Preference</span>
                  <span className="text-secondary font-normal">Max 3 choices</span>
                </label>
                <div className="flex flex-wrap gap-3">
                  {COUNTRIES.map((country) => {
                    const isSelected = formData.countriesOfInterest.includes(country);
                    const isDisabled = !isSelected && formData.countriesOfInterest.length >= 3;
                    return (
                      <button
                        type="button"
                        key={country}
                        onClick={() => toggleCountry(country)}
                        disabled={isDisabled}
                        className={`px-5 py-3 rounded-xl border-2 transition-all font-semibold text-sm flex items-center gap-2
                          ${isSelected 
                            ? 'border-secondary bg-secondary text-white shadow-md' 
                            : 'border-outline-variant/30 hover:border-outline text-on-surface-variant hover:bg-surface-container-lowest'
                          }
                          ${isDisabled ? 'opacity-50 cursor-not-allowed hover:border-outline-variant/30' : ''}
                        `}
                      >
                        {isSelected && <span className="material-symbols-outlined text-[18px]">check</span>}
                        {country}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Submit Action */}
          <div className="text-center pt-8">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto px-16 py-6 bg-secondary text-white rounded-2xl font-extrabold text-xl hover:shadow-[0_20px_50px_-12px_rgba(75,65,225,0.4)] hover:-translate-y-1 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 mx-auto"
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
            <p className="text-on-surface-variant text-sm mt-4">
              Your information is secure and will only be used to provide career guidance.
            </p>
          </div>

        </form>
      </main>
      <Footer />
    </>
  );
}
