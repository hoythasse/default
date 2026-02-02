import { useState } from 'react';
import { AlertTriangle, Lightbulb, ChevronDown, ChevronUp, Play } from 'lucide-react';
import type { Step } from '../../types';
import { ImageLightbox, ImageWithZoom } from '../common/ImageLightbox';
import { useApp } from '../../context/AppContext';

interface StepContentProps {
  step: Step;
  repairId: string;
}

export function StepContent({ step, repairId }: StepContentProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [tipsExpanded, setTipsExpanded] = useState(false);
  const { isStepComplete, markStepComplete } = useApp();
  const completed = isStepComplete(repairId, step.stepNumber);

  return (
    <div className="space-y-6">
      {/* Step Image */}
      <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden">
        <ImageWithZoom
          src={step.image}
          alt={step.imageAlt}
          className="w-full h-full"
          onOpenLightbox={() => setLightboxOpen(true)}
        />
      </div>

      <ImageLightbox
        src={step.image}
        alt={step.imageAlt}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />

      {/* Step Title and Description */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          {step.stepNumber}. {step.title}
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed">
          {step.description}
        </p>
      </div>

      {/* Warnings */}
      {step.warnings && step.warnings.length > 0 && (
        <div className="space-y-2">
          {step.warnings.map((warning, index) => (
            <div
              key={index}
              className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4"
            >
              <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-amber-800">{warning}</p>
            </div>
          ))}
        </div>
      )}

      {/* Pro Tips */}
      {step.proTips && step.proTips.length > 0 && (
        <div className="bg-blue-50 rounded-xl overflow-hidden">
          <button
            onClick={() => setTipsExpanded(!tipsExpanded)}
            className="w-full flex items-center justify-between p-4 text-left hover:bg-blue-100/50 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-blue-600" />
              <span className="font-medium text-blue-900">
                Pro Tip{step.proTips.length > 1 ? 's' : ''}
              </span>
            </div>
            {tipsExpanded ? (
              <ChevronUp className="h-5 w-5 text-blue-600" />
            ) : (
              <ChevronDown className="h-5 w-5 text-blue-600" />
            )}
          </button>
          {tipsExpanded && (
            <div className="px-4 pb-4 space-y-2">
              {step.proTips.map((tip, index) => (
                <p key={index} className="text-blue-800 pl-7">
                  {tip}
                </p>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Video Link */}
      {step.videoUrl && (
        <a
          href={step.videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 p-4 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
        >
          <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center">
            <Play className="h-5 w-5 text-white fill-white" />
          </div>
          <div>
            <div className="font-medium text-gray-900">Watch Video Tutorial</div>
            <div className="text-sm text-gray-600">See this step demonstrated</div>
          </div>
        </a>
      )}

      {/* Mark Complete Checkbox */}
      <label className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors">
        <input
          type="checkbox"
          checked={completed}
          onChange={() => markStepComplete(repairId, step.stepNumber)}
          className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />
        <span className={`font-medium ${completed ? 'text-emerald-700' : 'text-gray-700'}`}>
          {completed ? 'Step completed!' : 'Mark this step as complete'}
        </span>
      </label>
    </div>
  );
}
