import React from "react";

interface StepperProps {
  steps: string[];
  currentStep: number;
}

export default function Stepper({ steps, currentStep }: StepperProps) {
  return (
    <div className="flex justify-between items-center">
      {steps.map((step, index) => (
        <div key={index} className="flex-1 text-center">
          <div
            className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center font-bold ${
              index <= currentStep ? "bg-blue-500 text-white" : "bg-gray-300 text-gray-700"
            }`}
          >
            {index + 1}
          </div>
          <p className={`mt-2 text-sm ${index === currentStep ? "font-semibold" : ""}`}>
            {step}
          </p>
        </div>
      ))}
    </div>
  );
}
