interface StepIndicatorProps {
  currentStep: number;
}

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  const steps = [
    { number: 1, label: 'General Information' },
    { number: 2, label: 'Benefits' },
    { number: 3, label: 'Properties' },
    { number: 4, label: 'FAQ' },
    { number: 5, label: 'Overview' },
  ];

  return (
    <div className="flex items-center justify-center gap-4">
      {steps.map((step, index) => (
        <div key={step.number} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors ${
                currentStep > step.number
                  ? 'border-primary bg-primary text-primary-foreground'
                  : currentStep === step.number
                  ? 'border-primary bg-white text-primary'
                  : 'border-border bg-white text-muted-foreground'
              }`}
            >
              {currentStep > step.number ? (
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              ) : (
                `0${step.number}`
              )}
            </div>
            <label
              className={`mt-2 text-center text-xs font-medium ${
                currentStep >= step.number ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              {step.label}
            </label>
          </div>
          {index < steps.length - 1 && (
            <div
              className={`mx-4 h-0.5 w-16 transition-colors ${
                currentStep > step.number ? 'bg-primary' : 'bg-border'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
