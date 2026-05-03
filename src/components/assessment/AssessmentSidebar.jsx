export default function AssessmentSidebar({ steps, currentStep }) {
  return (
    <div className="sticky top-32 space-y-8 hidden lg:block">
      <div className="mb-10">
        <h3 className="text-secondary font-bold tracking-widest text-xs uppercase mb-1">
          Your Progress
        </h3>
        <p className="text-on-surface font-bold text-xl">
          {Math.round(((currentStep + 1) / steps.length) * 100)}% Complete
        </p>
      </div>

      <div className="space-y-0">
        {steps.map((step, i) => {
          const isActive = i === currentStep;
          const isCompleted = i < currentStep;
          
          return (
            <div key={step.id} className="relative flex gap-6 pb-12 last:pb-0">
              {/* Line */}
              {i !== steps.length - 1 && (
                <div 
                  className={`absolute left-[19px] top-[40px] w-0.5 h-[calc(100%-40px)] transition-colors duration-500 ${
                    isCompleted ? "bg-secondary" : "bg-outline-variant/30"
                  }`} 
                />
              )}

              {/* Icon/Circle */}
              <div 
                className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  isActive 
                    ? "bg-secondary border-secondary text-white shadow-lg shadow-secondary/25" 
                    : isCompleted 
                      ? "bg-secondary/10 border-secondary text-secondary" 
                      : "bg-white border-outline-variant/30 text-on-surface-variant"
                }`}
              >
                {isCompleted ? (
                  <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                ) : (
                  <span className="text-sm font-bold">{i + 1}</span>
                )}
              </div>

              {/* Text */}
              <div className="flex flex-col justify-center">
                <span 
                  className={`text-xs font-bold uppercase tracking-widest transition-colors ${
                    isActive ? "text-secondary" : isCompleted ? "text-on-surface" : "text-on-surface-variant/60"
                  }`}
                >
                  Step {i + 1}
                </span>
                <span 
                  className={`font-bold transition-colors ${
                    isActive ? "text-on-surface text-lg" : "text-on-surface-variant"
                  }`}
                >
                  {step.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
