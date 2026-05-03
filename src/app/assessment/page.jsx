"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import QuickForm from "@/components/assessment/QuickForm";
import AcademicStep from "@/components/assessment/AcademicStep";
import CareerStep from "@/components/assessment/CareerStep";
import PreferencesStep from "@/components/assessment/PreferencesStep";
import BehaviouralStep from "@/components/assessment/BehaviouralStep";
import AssessmentSidebar from "@/components/assessment/AssessmentSidebar";
import ProgressBar from "@/components/assessment/ProgressBar";

const STEPS = [
  { id: "quick", label: "About You" },
  { id: "academic", label: "Academics" },
  { id: "career", label: "Career Direction" },
  { id: "preferences", label: "Preferences" },
  { id: "behavioural", label: "Almost Done" },
];

const initialFormData = {
  // Quick Form
  name: "",
  email: "",
  phone: "",
  stage: "",
  stream: "",
  goal: "",
  // Academic
  marks10th: "",
  marks12th: "",
  strongSubjects: [],
  weakSubjects: [],
  // Career
  fieldsOfInterest: [],
  examPrep: "",
  attempts: "",
  backupAwareness: "",
  // Preferences
  studyLocation: "",
  countriesOfInterest: [],
  budget: "",
  locationFlexibility: "",
  // Behavioural
  studyHours: "",
  stressLevel: "",
  urgency: "",
};

export default function AssessmentPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const updateFormData = useCallback((field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleNext = () => {
    setError("");
    if (currentStep === 0) {
      // Validate quick form
      if (!formData.name || !formData.email || !formData.phone || !formData.stage || !formData.stream || !formData.goal) {
        setError("Please fill in all fields before continuing.");
        return;
      }
      if (!formData.email.includes("@")) {
        setError("Please enter a valid email address.");
        return;
      }
      if (formData.phone.length < 10) {
        setError("Please enter a valid 10-digit phone number.");
        return;
      }
    }
    setCurrentStep((prev) => Math.min(prev + 1, STEPS.length - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setError("");
    setCurrentStep((prev) => Math.max(prev - 1, 0));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError("");

    try {
      const appsScriptUrl = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL;
      const leadId = `MR-${Date.now().toString().slice(-6)}`;

      if (appsScriptUrl) {
        await fetch(appsScriptUrl, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...formData,
            leadId,
            timestamp: new Date().toISOString(),
            strongSubjects: formData.strongSubjects.join(", "),
            weakSubjects: formData.weakSubjects.join(", "),
            fieldsOfInterest: formData.fieldsOfInterest.join(", "),
            countriesOfInterest: formData.countriesOfInterest.join(", "),
          }),
        });
      }

      const params = new URLSearchParams({
        leadId,
        name: formData.name,
        goal: formData.goal,
        phone: formData.phone,
        email: formData.email,
        stream: formData.stream,
      });
      router.push(`/thank-you?${params.toString()}`);
    } catch (err) {
      console.error("Submission Error:", err);
      setError("Something went wrong. Please try again.");
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <QuickForm formData={formData} updateFormData={updateFormData} />;
      case 1:
        return <AcademicStep formData={formData} updateFormData={updateFormData} />;
      case 2:
        return <CareerStep formData={formData} updateFormData={updateFormData} />;
      case 3:
        return <PreferencesStep formData={formData} updateFormData={updateFormData} />;
      case 4:
        return <BehaviouralStep formData={formData} updateFormData={updateFormData} />;
      default:
        return null;
    }
  };

  const isLastStep = currentStep === STEPS.length - 1;

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-32 px-6 max-w-[1280px] mx-auto bg-white min-h-screen">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
          {/* Sidebar - Desktop */}
          <div className="lg:w-1/3 xl:w-1/4">
            <AssessmentSidebar steps={STEPS} currentStep={currentStep} />
            
            {/* Mobile Progress Bar (Hidden on desktop) */}
            <div className="lg:hidden">
              <ProgressBar
                steps={STEPS}
                currentStep={currentStep}
                totalSteps={STEPS.length}
              />
            </div>
          </div>

          {/* Form Content */}
          <div className="flex-grow max-w-3xl">
            {/* Question Section */}
            <div className="animate-fade-in min-h-[400px]" key={currentStep}>
              {renderStep()}
            </div>

            {/* Error */}
            {error && (
              <div className="mt-8 px-5 py-4 bg-error-container text-on-error-container rounded-2xl text-sm font-semibold flex items-center gap-3 shadow-sm border border-error/10">
                <span className="material-symbols-outlined text-xl">error</span>
                {error}
              </div>
            )}

            {/* Navigation Controls */}
            <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-outline-variant/10 pt-10">
              {currentStep > 0 ? (
                <button
                  onClick={handleBack}
                  className="group flex items-center gap-3 font-bold text-sm text-on-surface-variant hover:text-secondary transition-all uppercase tracking-widest"
                >
                  <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform">
                    arrow_back
                  </span>
                  Back
                </button>
              ) : (
                <div />
              )}

              <button
                onClick={isLastStep ? handleSubmit : handleNext}
                disabled={isSubmitting}
                className="w-full md:w-auto px-12 py-5 bg-secondary text-white rounded-2xl font-extrabold text-lg hover:shadow-[0_20px_50px_-12px_rgba(75,65,225,0.4)] hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin material-symbols-outlined">
                      progress_activity
                    </span>
                    Saving Profile...
                  </>
                ) : isLastStep ? (
                  <>
                    Get My Career Roadmap
                    <span className="material-symbols-outlined">verified</span>
                  </>
                ) : (
                  <>
                    Continue
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
