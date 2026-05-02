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
      if (!formData.name || !formData.phone || !formData.stage || !formData.stream || !formData.goal) {
        setError("Please fill in all fields before continuing.");
        return;
      }
      if (formData.phone.length < 10) {
        setError("Please enter a valid 10-digit phone number.");
        return;
      }
    }
    setCurrentStep((prev) => Math.min(prev + 1, STEPS.length - 1));
  };

  const handleBack = () => {
    setError("");
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError("");

    try {
      // In V1, submit to Google Apps Script endpoint
      const appsScriptUrl = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL;

      if (appsScriptUrl) {
        await fetch(appsScriptUrl, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...formData,
            timestamp: new Date().toISOString(),
            strongSubjects: formData.strongSubjects.join(", "),
            weakSubjects: formData.weakSubjects.join(", "),
            fieldsOfInterest: formData.fieldsOfInterest.join(", "),
            countriesOfInterest: formData.countriesOfInterest.join(", "),
          }),
        });
      }

      // Navigate to thank-you page with student data
      const params = new URLSearchParams({
        name: formData.name,
        goal: formData.goal,
        phone: formData.phone,
      });
      router.push(`/thank-you?${params.toString()}`);
    } catch (err) {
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
      <main className="pt-24 pb-32 px-6 max-w-4xl mx-auto mesh-bg min-h-screen">
        {/* Progress Section */}
        <ProgressBar
          steps={STEPS}
          currentStep={currentStep}
          totalSteps={STEPS.length}
        />

        {/* Question Section */}
        <div className="animate-fade-in" key={currentStep}>
          {renderStep()}
        </div>

        {/* Error */}
        {error && (
          <div className="mt-6 px-4 py-3 bg-error-container text-on-error-container rounded-xl text-sm font-medium flex items-center gap-2">
            <span className="material-symbols-outlined text-base">error</span>
            {error}
          </div>
        )}

        {/* Navigation Controls */}
        <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-outline-variant/20 pt-8">
          {currentStep > 0 ? (
            <button
              onClick={handleBack}
              className="group flex items-center gap-2 font-semibold text-sm text-on-surface-variant hover:text-on-surface transition-colors uppercase tracking-widest"
            >
              <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform">
                arrow_back
              </span>
              Previous
            </button>
          ) : (
            <div />
          )}

          <button
            onClick={isLastStep ? handleSubmit : handleNext}
            disabled={isSubmitting}
            className="w-full md:w-auto px-10 py-4 bg-secondary text-on-secondary rounded-full font-bold text-lg hover:shadow-[0_12px_40px_-8px_rgba(75,65,225,0.5)] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <span className="animate-spin material-symbols-outlined">
                  progress_activity
                </span>
                Submitting...
              </>
            ) : isLastStep ? (
              <>
                Submit & Get My Path Preview
                <span className="material-symbols-outlined">check_circle</span>
              </>
            ) : (
              <>
                Next
                <span className="material-symbols-outlined">arrow_forward</span>
              </>
            )}
          </button>
        </div>
      </main>
      <Footer />
    </>
  );
}
