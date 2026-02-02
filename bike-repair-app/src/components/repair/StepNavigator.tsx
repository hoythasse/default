import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../common/Button';
import { ProgressBar } from '../common/ProgressBar';

interface StepNavigatorProps {
  currentStep: number;
  totalSteps: number;
  onPrevious: () => void;
  onNext: () => void;
  onJumpToStep: (step: number) => void;
}

export function StepNavigator({
  currentStep,
  totalSteps,
  onPrevious,
  onNext,
  onJumpToStep,
}: StepNavigatorProps) {
  return (
    <div className="space-y-4">
      {/* Progress Bar */}
      <ProgressBar current={currentStep} total={totalSteps} />

      {/* Navigation Buttons */}
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          onClick={onPrevious}
          disabled={currentStep === 1}
          className="flex-1 min-h-[52px]"
        >
          <ChevronLeft className="h-5 w-5" />
          <span className="hidden sm:inline">Previous</span>
        </Button>

        {/* Step Selector Dropdown */}
        <div className="relative">
          <select
            value={currentStep}
            onChange={(e) => onJumpToStep(Number(e.target.value))}
            className="appearance-none bg-gray-100 border-0 rounded-lg px-4 py-3 pr-8 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-blue-500 cursor-pointer"
            aria-label="Jump to step"
          >
            {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => (
              <option key={step} value={step}>
                Step {step}
              </option>
            ))}
          </select>
          <ChevronRight className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 rotate-90 pointer-events-none" />
        </div>

        <Button
          variant="primary"
          onClick={onNext}
          disabled={currentStep === totalSteps}
          className="flex-1 min-h-[52px]"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}

// Sticky header version for mobile
export function StickyStepHeader({
  currentStep,
  totalSteps,
  title,
}: {
  currentStep: number;
  totalSteps: number;
  title: string;
}) {
  return (
    <div className="sticky top-16 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-200 px-4 py-3 -mx-4 sm:-mx-6 lg:-mx-8">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-blue-600">
            Step {currentStep} of {totalSteps}
          </span>
          <span className="text-sm text-gray-500 truncate ml-4">{title}</span>
        </div>
        <ProgressBar current={currentStep} total={totalSteps} showLabel={false} size="sm" />
      </div>
    </div>
  );
}
