"use client";

import React, { useState } from "react";
import Stepper from "@/components/Stepper";
import Step1 from "@/components/Step1";
import Step2 from "@/components/Step2";
import Step3 from "@/components/Step3";

export default function Page() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    gender: "",
    address: "",
    city: "",
    country: "",
  });

  const steps = ["Personal Info", "Address Info", "Confirmation"];

  const handleNext = (data: any) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setCurrentStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setCurrentStep((prev) => prev - 1);
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow rounded">
      <Stepper steps={steps} currentStep={currentStep} />

      <div className="mt-6">
        {currentStep === 0 && (
          <Step1 onNext={handleNext} defaultValues={formData} />
        )}
        {currentStep === 1 && (
          <Step2
            onNext={handleNext}
            onBack={handleBack}
            defaultValues={formData}
          />
        )}
        {currentStep === 2 && (
          <Step3 data={formData} onBack={handleBack} />
        )}
      </div>
    </div>
  );
}
