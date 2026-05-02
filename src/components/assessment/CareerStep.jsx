import {
  interestOptions,
  examPrepOptions,
  attemptOptions,
  backupAwarenessOptions,
} from "@/data/formOptions";

export default function CareerStep({ formData, updateFormData }) {
  const toggleMulti = (field, value) => {
    const current = formData[field];
    if (current.includes(value)) {
      updateFormData(field, current.filter((v) => v !== value));
    } else {
      updateFormData(field, [...current, value]);
    }
  };

  const icons = {
    Medicine: "health_and_safety",
    Engineering: "engineering",
    Law: "gavel",
    Design: "palette",
    Business: "business",
    Teaching: "school",
    Arts: "music_note",
    "Not Sure": "help",
  };

  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="font-[var(--font-display)] text-3xl md:text-4xl font-bold text-on-surface leading-tight">
          Where do you see yourself?
        </h1>
        <p className="text-on-surface-variant text-lg max-w-2xl">
          It&apos;s okay to be unsure. Select what interests you even a little —
          we&apos;ll help narrow it down.
        </p>
      </div>

      <div className="space-y-8">
        {/* Fields of Interest */}
        <div>
          <label className="block text-sm font-bold text-on-surface mb-3">
            Fields of Interest{" "}
            <span className="text-on-surface-variant font-normal">(select all that appeal to you)</span>
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {interestOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => toggleMulti("fieldsOfInterest", option)}
                className={`group p-4 rounded-2xl border-2 font-semibold text-sm transition-all flex flex-col items-center gap-2 ${
                  formData.fieldsOfInterest.includes(option)
                    ? "border-secondary bg-secondary/10 text-secondary shadow-md shadow-secondary/10"
                    : "border-outline-variant/20 bg-white/50 text-on-surface hover:border-secondary/30 hover:bg-white"
                }`}
              >
                <span
                  className="material-symbols-outlined text-2xl"
                  style={{
                    fontVariationSettings: formData.fieldsOfInterest.includes(option)
                      ? "'FILL' 1"
                      : "'FILL' 0",
                  }}
                >
                  {icons[option] || "category"}
                </span>
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Exam Preparation */}
        <div>
          <label className="block text-sm font-bold text-on-surface mb-3">
            Current Exam Preparation
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {examPrepOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => updateFormData("examPrep", option)}
                className={`p-4 rounded-2xl border-2 font-semibold text-sm transition-all text-left ${
                  formData.examPrep === option
                    ? "border-secondary bg-secondary/10 text-secondary"
                    : "border-outline-variant/20 bg-white/50 text-on-surface hover:border-secondary/40"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Number of Attempts */}
        <div>
          <label className="block text-sm font-bold text-on-surface mb-3">
            Number of Attempts{" "}
            <span className="text-on-surface-variant font-normal">(if dropper)</span>
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {attemptOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => updateFormData("attempts", option)}
                className={`p-4 rounded-2xl border-2 font-semibold text-sm transition-all ${
                  formData.attempts === option
                    ? "border-secondary bg-secondary/10 text-secondary"
                    : "border-outline-variant/20 bg-white/50 text-on-surface hover:border-secondary/40"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Backup Awareness */}
        <div>
          <label className="block text-sm font-bold text-on-surface mb-3">
            Aware of backup options?
          </label>
          <div className="grid grid-cols-3 gap-3">
            {backupAwarenessOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => updateFormData("backupAwareness", option)}
                className={`p-4 rounded-2xl border-2 font-semibold text-sm transition-all ${
                  formData.backupAwareness === option
                    ? "border-secondary bg-secondary/10 text-secondary"
                    : "border-outline-variant/20 bg-white/50 text-on-surface hover:border-secondary/40"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
