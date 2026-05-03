import { stageOptions, streamOptions, goalOptions } from "@/data/formOptions";

export default function QuickForm({ formData, updateFormData }) {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="font-[var(--font-display)] text-3xl md:text-4xl font-bold text-on-surface leading-tight">
          Let&apos;s get to know you
        </h1>
        <p className="text-on-surface-variant text-lg max-w-2xl">
          Just 5 quick questions to start. This helps us understand who you are
          so we can give you the best guidance.
        </p>
      </div>

      <div className="space-y-6">
        {/* Name */}
        <div>
          <label className="block text-sm font-bold text-on-surface mb-2">
            Full Name
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => updateFormData("name", e.target.value)}
            placeholder="Enter your full name"
            className="w-full px-5 py-4 bg-white/70 backdrop-blur-sm border border-outline-variant/30 rounded-2xl text-on-surface focus:ring-2 focus:ring-secondary focus:border-secondary transition-all outline-none text-base"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-bold text-on-surface mb-2">
            Email Address
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => updateFormData("email", e.target.value)}
            placeholder="you@example.com"
            className="w-full px-5 py-4 bg-white/70 backdrop-blur-sm border border-outline-variant/30 rounded-2xl text-on-surface focus:ring-2 focus:ring-secondary focus:border-secondary transition-all outline-none text-base"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-bold text-on-surface mb-2">
            Phone Number{" "}
            <span className="text-on-surface-variant font-normal">
              (WhatsApp preferred)
            </span>
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => updateFormData("phone", e.target.value.replace(/\D/g, "").slice(0, 10))}
            placeholder="98XXXXXXXX"
            className="w-full px-5 py-4 bg-white/70 backdrop-blur-sm border border-outline-variant/30 rounded-2xl text-on-surface focus:ring-2 focus:ring-secondary focus:border-secondary transition-all outline-none text-base"
          />
        </div>

        {/* Stage */}
        <div>
          <label className="block text-sm font-bold text-on-surface mb-3">
            Currently in
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {stageOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => updateFormData("stage", option)}
                className={`p-4 rounded-2xl border-2 font-semibold text-sm transition-all ${
                  formData.stage === option
                    ? "border-secondary bg-secondary/10 text-secondary shadow-md shadow-secondary/10"
                    : "border-outline-variant/20 bg-white/50 text-on-surface hover:border-secondary/40 hover:bg-white"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Stream */}
        <div>
          <label className="block text-sm font-bold text-on-surface mb-3">
            Stream
          </label>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {streamOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => updateFormData("stream", option)}
                className={`p-4 rounded-2xl border-2 font-semibold text-sm transition-all ${
                  formData.stream === option
                    ? "border-secondary bg-secondary/10 text-secondary shadow-md shadow-secondary/10"
                    : "border-outline-variant/20 bg-white/50 text-on-surface hover:border-secondary/40 hover:bg-white"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Goal */}
        <div>
          <label className="block text-sm font-bold text-on-surface mb-3">
            Primary Goal
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {goalOptions.map((option) => {
              const icons = {
                NEET: "health_and_safety",
                JEE: "engineering",
                "Study Abroad": "flight_takeoff",
                "Not Sure": "help",
                Other: "more_horiz",
              };
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => updateFormData("goal", option)}
                  className={`p-4 rounded-2xl border-2 font-semibold text-sm transition-all flex items-center gap-3 ${
                    formData.goal === option
                      ? "border-secondary bg-secondary/10 text-secondary shadow-md shadow-secondary/10"
                      : "border-outline-variant/20 bg-white/50 text-on-surface hover:border-secondary/40 hover:bg-white"
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-xl"
                    style={{ fontVariationSettings: formData.goal === option ? "'FILL' 1" : "'FILL' 0" }}
                  >
                    {icons[option]}
                  </span>
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
