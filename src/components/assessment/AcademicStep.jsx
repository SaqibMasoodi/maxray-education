import { subjectOptions } from "@/data/formOptions";

export default function AcademicStep({ formData, updateFormData }) {
  const toggleMulti = (field, value) => {
    const current = formData[field];
    if (current.includes(value)) {
      updateFormData(field, current.filter((v) => v !== value));
    } else {
      updateFormData(field, [...current, value]);
    }
  };

  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="font-[var(--font-display)] text-3xl md:text-4xl font-bold text-on-surface leading-tight">
          Tell us about your academics
        </h1>
        <p className="text-on-surface-variant text-lg max-w-2xl">
          This helps your counsellor understand your academic standing. Don&apos;t worry — there are no wrong answers.
        </p>
      </div>

      <div className="space-y-8">
        {/* 10th Marks */}
        <div>
          <label className="block text-sm font-bold text-on-surface mb-2">
            10th Board Marks{" "}
            <span className="text-on-surface-variant font-normal">(percentage)</span>
          </label>
          <input
            type="text"
            value={formData.marks10th}
            onChange={(e) => updateFormData("marks10th", e.target.value)}
            placeholder="e.g. 85%"
            className="w-full px-5 py-4 bg-white/70 backdrop-blur-sm border border-outline-variant/30 rounded-2xl text-on-surface focus:ring-2 focus:ring-secondary focus:border-secondary transition-all outline-none"
          />
        </div>

        {/* 12th Marks */}
        <div>
          <label className="block text-sm font-bold text-on-surface mb-2">
            12th Marks or Expected Marks{" "}
            <span className="text-on-surface-variant font-normal">(percentage)</span>
          </label>
          <input
            type="text"
            value={formData.marks12th}
            onChange={(e) => updateFormData("marks12th", e.target.value)}
            placeholder="e.g. 78% or expected 80%"
            className="w-full px-5 py-4 bg-white/70 backdrop-blur-sm border border-outline-variant/30 rounded-2xl text-on-surface focus:ring-2 focus:ring-secondary focus:border-secondary transition-all outline-none"
          />
        </div>

        {/* Strong Subjects */}
        <div>
          <label className="block text-sm font-bold text-on-surface mb-3">
            Strongest Subjects{" "}
            <span className="text-on-surface-variant font-normal">(select all that apply)</span>
          </label>
          <div className="flex flex-wrap gap-3">
            {subjectOptions.map((subject) => (
              <button
                key={`strong-${subject}`}
                type="button"
                onClick={() => toggleMulti("strongSubjects", subject)}
                className={`px-5 py-3 rounded-full border-2 font-semibold text-sm transition-all ${
                  formData.strongSubjects.includes(subject)
                    ? "border-on-tertiary-container bg-tertiary-fixed/15 text-on-tertiary-container"
                    : "border-outline-variant/20 bg-white/50 text-on-surface hover:border-on-tertiary-container/30"
                }`}
              >
                {formData.strongSubjects.includes(subject) && (
                  <span className="material-symbols-outlined text-sm mr-1 align-middle">check</span>
                )}
                {subject}
              </button>
            ))}
          </div>
        </div>

        {/* Weak Subjects */}
        <div>
          <label className="block text-sm font-bold text-on-surface mb-3">
            Weakest Subjects{" "}
            <span className="text-on-surface-variant font-normal">(select all that apply)</span>
          </label>
          <div className="flex flex-wrap gap-3">
            {subjectOptions.map((subject) => (
              <button
                key={`weak-${subject}`}
                type="button"
                onClick={() => toggleMulti("weakSubjects", subject)}
                className={`px-5 py-3 rounded-full border-2 font-semibold text-sm transition-all ${
                  formData.weakSubjects.includes(subject)
                    ? "border-error bg-error-container/30 text-on-error-container"
                    : "border-outline-variant/20 bg-white/50 text-on-surface hover:border-error/30"
                }`}
              >
                {formData.weakSubjects.includes(subject) && (
                  <span className="material-symbols-outlined text-sm mr-1 align-middle">check</span>
                )}
                {subject}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
