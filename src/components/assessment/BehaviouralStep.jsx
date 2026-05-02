import { studyHoursOptions, stressOptions, urgencyOptions } from "@/data/formOptions";

export default function BehaviouralStep({ formData, updateFormData }) {
  const stressIcons = { "Not at all": "sentiment_satisfied", Slightly: "sentiment_neutral", Moderately: "sentiment_dissatisfied", "Very stressed": "sentiment_very_dissatisfied" };
  const urgencyIcons = { ASAP: "priority_high", "Within a month": "schedule", "No rush": "self_improvement" };

  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="font-[var(--font-display)] text-3xl md:text-4xl font-bold text-on-surface leading-tight">Almost there!</h1>
        <p className="text-on-surface-variant text-lg max-w-2xl">Just a few quick questions to help your counsellor understand your current state of mind.</p>
      </div>
      <div className="space-y-8">
        <div>
          <label className="block text-sm font-bold text-on-surface mb-3">Daily Study Hours</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {studyHoursOptions.map((opt) => (
              <button key={opt} type="button" onClick={() => updateFormData("studyHours", opt)}
                className={`p-4 rounded-2xl border-2 font-semibold text-sm transition-all ${formData.studyHours === opt ? "border-secondary bg-secondary/10 text-secondary" : "border-outline-variant/20 bg-white/50 text-on-surface hover:border-secondary/40"}`}>{opt}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-bold text-on-surface mb-3">How stressed are you about career decisions?</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {stressOptions.map((opt) => (
              <button key={opt} type="button" onClick={() => updateFormData("stressLevel", opt)}
                className={`p-5 rounded-2xl border-2 font-semibold text-sm transition-all flex flex-col items-center gap-2 ${formData.stressLevel === opt ? "border-secondary bg-secondary/10 text-secondary shadow-md" : "border-outline-variant/20 bg-white/50 text-on-surface hover:border-secondary/40"}`}>
                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: formData.stressLevel === opt ? "'FILL' 1" : "'FILL' 0" }}>{stressIcons[opt]}</span>
                {opt}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-bold text-on-surface mb-3">How soon do you need guidance?</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {urgencyOptions.map((opt) => (
              <button key={opt} type="button" onClick={() => updateFormData("urgency", opt)}
                className={`p-5 rounded-2xl border-2 font-semibold text-sm transition-all flex items-center gap-3 ${formData.urgency === opt ? "border-secondary bg-secondary/10 text-secondary shadow-md" : "border-outline-variant/20 bg-white/50 text-on-surface hover:border-secondary/40"}`}>
                <span className="material-symbols-outlined text-xl">{urgencyIcons[opt]}</span>{opt}
              </button>
            ))}
          </div>
        </div>
        {/* Pro tip card */}
        <div className="glass-card p-6 rounded-2xl border-l-4 border-l-secondary mt-4">
          <span className="font-semibold text-secondary text-xs uppercase tracking-widest block mb-2">Pro Tip</span>
          <p className="text-sm text-on-surface-variant">There are no wrong answers. This helps your counsellor understand your mindset and provide more relevant advice.</p>
        </div>
      </div>
    </div>
  );
}
