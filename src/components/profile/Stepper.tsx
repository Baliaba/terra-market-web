'use client';

import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface StepperStep {
  id: string;
  title: string;
  description?: string;
}

interface StepperProps {
  steps: StepperStep[];
  currentStep: number;
  className?: string;
}

export function Stepper({ steps, currentStep, className }: StepperProps) {
  return (
    <div className={cn("w-full", className)}>
      <nav aria-label="Progress">
        {/* Version Desktop */}
        <div className="hidden md:block">
          <ol className="flex items-center justify-between">
            {steps.map((step, index) => {
              const stepNumber = index + 1;
              const isCompleted = stepNumber < currentStep;
              const isCurrent = stepNumber === currentStep;
              
              return (
                <li key={step.id} className="flex items-center flex-1">
                  <div className="flex flex-col items-center group">
                    {/* Step Circle */}
                    <div
                      className={cn(
                        "flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-200",
                        {
                          "bg-emerald-600 border-emerald-600 text-white": isCompleted,
                          "bg-emerald-600 border-emerald-600 text-white ring-4 ring-emerald-100": isCurrent,
                          "bg-gray-700 border-gray-600 text-gray-400": !isCompleted && !isCurrent
                        }
                      )}
                    >
                      {isCompleted ? (
                        <Check className="w-5 h-5" />
                      ) : (
                        <span className="text-sm font-medium">{stepNumber}</span>
                      )}
                    </div>
                    
                    {/* Step Label */}
                    <div className="mt-3 text-center">
                      <p
                        className={cn(
                          "text-sm font-medium transition-colors duration-200",
                          {
                            "text-emerald-600": isCompleted || isCurrent,
                            "text-gray-400": !isCompleted && !isCurrent
                          }
                        )}
                      >
                        {step.title}
                      </p>
                      {step.description && (
                        <p className="text-xs text-gray-400 mt-1 max-w-24">
                          {step.description}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  {/* Connector Line */}
                  {index < steps.length - 1 && (
                    <div
                      className={cn(
                        "flex-1 h-0.5 mx-4 transition-colors duration-200",
                        {
                          "bg-emerald-600": stepNumber < currentStep,
                          "bg-gray-600": stepNumber >= currentStep
                        }
                      )}
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        {/* Version Mobile */}
        <div className="md:hidden">
          <div className="flex items-center justify-center mb-4">
            <div className="flex items-center space-x-2">
              {steps.map((step, index) => {
                const stepNumber = index + 1;
                const isCompleted = stepNumber < currentStep;
                const isCurrent = stepNumber === currentStep;
                
                return (
                  <div key={step.id} className="flex items-center">
                    <div
                      className={cn(
                        "flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-200",
                        {
                          "bg-emerald-600 border-emerald-600 text-white": isCompleted,
                          "bg-emerald-600 border-emerald-600 text-white": isCurrent,
                          "bg-gray-700 border-gray-600 text-gray-400": !isCompleted && !isCurrent
                        }
                      )}
                    >
                      {isCompleted ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <span className="text-xs font-medium">{stepNumber}</span>
                      )}
                    </div>
                    
                    {/* Connector Line Mobile */}
                    {index < steps.length - 1 && (
                      <div
                        className={cn(
                          "w-8 h-0.5 mx-2 transition-colors duration-200",
                          {
                            "bg-emerald-600": stepNumber < currentStep,
                            "bg-gray-600": stepNumber >= currentStep
                          }
                        )}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Titre et description étape actuelle pour mobile */}
          <div className="text-center">
            <p className="text-lg font-semibold text-emerald-600 mb-1">
              {steps[currentStep - 1]?.title}
            </p>
            {steps[currentStep - 1]?.description && (
              <p className="text-sm text-gray-400">
                {steps[currentStep - 1]?.description}
              </p>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
}
