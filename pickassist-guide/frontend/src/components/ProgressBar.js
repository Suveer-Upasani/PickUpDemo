import React from 'react';

const ProgressBar = ({ currentStep }) => {
  const steps = [
    { id: 1, name: 'Business' },
    { id: 2, name: 'Model' },
    { id: 3, name: 'Requirements' },
    { id: 4, name: 'Summary' },
  ];

  return (
    <div className="mb-8 px-4 max-w-2xl mx-auto">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <React.Fragment key={step.id}>
            <div className="flex flex-col items-center">
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 transition-colors duration-300 ${
                  currentStep >= step.id 
                    ? 'bg-brand-blue border-brand-blue text-white' 
                    : 'bg-white border-gray-300 text-gray-400'
                }`}
                aria-current={currentStep === step.id ? 'step' : undefined}
              >
                {step.id}
              </div>
              <span className={`text-xs mt-2 font-medium ${currentStep >= step.id ? 'text-brand-blue' : 'text-gray-400'}`}>
                {step.name}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className={`flex-1 h-1 mx-2 mb-6 ${currentStep > step.id ? 'bg-brand-blue' : 'bg-gray-200'}`}></div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default ProgressBar;
