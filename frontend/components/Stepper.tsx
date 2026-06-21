import React from "react";
import { Plug, MessageCircle, Sparkles, Play } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

interface StepperProps {
  currentStep: number;
}

export default function Stepper({ currentStep }: StepperProps) {
  const { t, isRTL } = useLanguage();

  const STEPS = [
    { id: 1, label: t.connect, icon: Plug },
    { id: 2, label: t.ask, icon: MessageCircle },
    { id: 3, label: t.generate, icon: Sparkles },
    { id: 4, label: t.execute, icon: Play },
  ];

  return (
    <div
      className="card px-4 sm:px-6 py-4"
      dir={isRTL ? "rtl" : "ltr"}
      style={{ fontFamily: isRTL ? "'Noto Sans Arabic', sans-serif" : undefined }}
    >
      <div className="flex items-center">
        {STEPS.map((step, idx) => (
          <React.Fragment key={step.id}>
            <div
              className={`step-node ${
                step.id < currentStep
                  ? "done"
                  : step.id === currentStep
                    ? "active"
                    : ""
              }`}
            >
              <div className="step-circle border-2 border-black">
                <step.icon className="w-4 h-4 text-black font-extrabold" />
              </div>
              <span className="step-label font-extrabold text-xs tracking-tight">{step.label}</span>
            </div>

            {idx < STEPS.length - 1 && (
              <div
                className={`step-line h-[3px] ${step.id < currentStep ? "bg-[#98ec6f]" : "bg-black"}`}
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
