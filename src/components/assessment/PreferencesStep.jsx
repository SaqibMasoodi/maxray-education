import {
  studyLocationOptions,
  countryOptions,
  budgetOptions,
  locationFlexOptions,
} from "@/data/formOptions";

export default function PreferencesStep({ formData, updateFormData }) {
  const toggleMulti = (field, value) => {
    const current = formData[field];
    if (current.includes(value)) {
      updateFormData(field, current.filter((v) => v !== value));
    } else {
      updateFormData(field, [...current, value]);
    }
  };

  const showCountries = formData.studyLocation === "Study Abroad" || formData.studyLocation === "Open to both";

  const locationIcons = { "Study in India": "flag", "Study Abroad": "public", "Open to both": "language" };

  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="font-[var(--font-display)] text-3xl md:text-4xl font-bold text-on-surface leading-tight">Your preferences matter</h1>
        <p className="text-on-surface-variant text-lg max-w-2xl">Help us understand what works for you — location, budget, and flexibility.</p>
      </div>
      <div className="space-y-8">
        <div>
          <label className="block text-sm font-bold text-on-surface mb-3">Where do you want to study?</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {studyLocationOptions.map((opt) => (
              <button key={opt} type="button" onClick={() => updateFormData("studyLocation", opt)}
                className={`p-5 rounded-2xl border-2 font-semibold text-sm transition-all flex items-center gap-3 ${formData.studyLocation === opt ? "border-secondary bg-secondary/10 text-secondary shadow-md" : "border-outline-variant/20 bg-white/50 text-on-surface hover:border-secondary/40"}`}>
                <span className="material-symbols-outlined text-xl">{locationIcons[opt]}</span>{opt}
              </button>
            ))}
          </div>
        </div>
        {showCountries && (
          <div className="animate-fade-in">
            <label className="block text-sm font-bold text-on-surface mb-3">Countries of Interest</label>
            <div className="flex flex-wrap gap-3">
              {countryOptions.map((c) => (
                <button key={c} type="button" onClick={() => toggleMulti("countriesOfInterest", c)}
                  className={`px-5 py-3 rounded-full border-2 font-semibold text-sm transition-all ${formData.countriesOfInterest.includes(c) ? "border-secondary bg-secondary-fixed/20 text-secondary" : "border-outline-variant/20 bg-white/50 text-on-surface hover:border-secondary/30"}`}>
                  {formData.countriesOfInterest.includes(c) && <span className="material-symbols-outlined text-sm mr-1 align-middle">check</span>}{c}
                </button>
              ))}
            </div>
          </div>
        )}
        <div>
          <label className="block text-sm font-bold text-on-surface mb-3">Budget Range (INR per year)</label>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {budgetOptions.map((opt) => (
              <button key={opt} type="button" onClick={() => updateFormData("budget", opt)}
                className={`p-4 rounded-2xl border-2 font-semibold text-sm transition-all ${formData.budget === opt ? "border-secondary bg-secondary/10 text-secondary" : "border-outline-variant/20 bg-white/50 text-on-surface hover:border-secondary/40"}`}>{opt}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-bold text-on-surface mb-3">Location Flexibility</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {locationFlexOptions.map((opt) => (
              <button key={opt} type="button" onClick={() => updateFormData("locationFlexibility", opt)}
                className={`p-4 rounded-2xl border-2 font-semibold text-sm transition-all ${formData.locationFlexibility === opt ? "border-secondary bg-secondary/10 text-secondary" : "border-outline-variant/20 bg-white/50 text-on-surface hover:border-secondary/40"}`}>{opt}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
