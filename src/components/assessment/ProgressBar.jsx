export default function ProgressBar({ steps, currentStep, totalSteps }) {
  const progress = ((currentStep + 1) / totalSteps) * 100;

  return (
    <div className="mb-12">
      <div className="flex justify-between items-end mb-4">
        <div>
          <span className="font-semibold text-secondary uppercase tracking-widest text-xs">
            Step {currentStep + 1} of {totalSteps}
          </span>
          <h2 className="font-[var(--font-display)] text-2xl font-bold text-on-surface">
            {steps[currentStep].label}
          </h2>
        </div>
        <div className="text-right">
          <span className="font-[var(--font-display)] text-2xl font-bold text-on-surface">
            {Math.round(progress)}%
          </span>
        </div>
      </div>

      {/* Progress track */}
      <div className="h-2.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
        <div
          className="h-full liquid-progress rounded-full transition-all duration-700 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Step indicators */}
      <div className="flex justify-between mt-3">
        {steps.map((step, i) => (
          <div
            key={step.id}
            className={`text-[10px] uppercase tracking-widest font-bold transition-colors hidden md:block ${
              i <= currentStep ? "text-secondary" : "text-outline-variant"
            }`}
          >
            {step.label}
          </div>
        ))}
      </div>
    </div>
  );
}
