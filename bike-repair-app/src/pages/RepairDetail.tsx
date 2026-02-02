import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, CheckCircle2, AlertTriangle, Wrench, ListChecks } from 'lucide-react';
import { getRepairBySlug, repairs } from '../data/repairs';
import { StepContent } from '../components/repair/StepContent';
import { StepNavigator, StickyStepHeader } from '../components/repair/StepNavigator';
import { ToolsList } from '../components/repair/ToolsList';
import { DifficultyBadge } from '../components/repair/DifficultyBadge';
import { Button } from '../components/common/Button';
import { useApp } from '../context/AppContext';
import { useWakeLock } from '../hooks/useWakeLock';
import { getTimeRange } from '../utils/helpers';

export function RepairDetail() {
  const { slug } = useParams<{ slug: string }>();
  const repair = getRepairBySlug(slug || '');
  const [currentStep, setCurrentStep] = useState(1);
  const [showTools, setShowTools] = useState(true);
  const { addRecentlyViewed, markRepairComplete, isRepairComplete, getCompletedStepsCount } = useApp();
  const { request: requestWakeLock, release: releaseWakeLock, isActive: wakeLockActive } = useWakeLock();

  useEffect(() => {
    if (repair) {
      addRecentlyViewed(repair.id);
    }
  }, [repair, addRecentlyViewed]);

  // Swipe handling for mobile
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;

    if (Math.abs(diff) > 50) {
      if (diff > 0 && currentStep < (repair?.steps.length || 1)) {
        setCurrentStep((s) => s + 1);
      } else if (diff < 0 && currentStep > 1) {
        setCurrentStep((s) => s - 1);
      }
    }
    setTouchStart(null);
  };

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!repair) return;
      if (e.key === 'ArrowRight' && currentStep < repair.steps.length) {
        setCurrentStep((s) => s + 1);
      } else if (e.key === 'ArrowLeft' && currentStep > 1) {
        setCurrentStep((s) => s - 1);
      }
    },
    [currentStep, repair]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  if (!repair) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Repair not found</h1>
          <Link to="/repairs">
            <Button variant="primary">Browse All Repairs</Button>
          </Link>
        </div>
      </div>
    );
  }

  const currentStepData = repair.steps[currentStep - 1];
  const isComplete = isRepairComplete(repair.id);
  const completedStepsCount = getCompletedStepsCount(repair.id, repair.steps.length);
  const allStepsComplete = completedStepsCount === repair.steps.length;

  const relatedRepairData = repair.relatedRepairs
    .map((id) => repairs.find((r) => r.id === id))
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-3xl px-4 py-4 sm:px-6 lg:px-8">
          <Link
            to="/repairs"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Repairs
          </Link>
        </div>
      </div>

      {/* Sticky Step Header (shows on scroll) */}
      <StickyStepHeader
        currentStep={currentStep}
        totalSteps={repair.steps.length}
        title={currentStepData.title}
      />

      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Repair Header */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{repair.title}</h1>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <DifficultyBadge difficulty={repair.difficulty} />
            <span className="inline-flex items-center gap-1.5 text-sm text-gray-600">
              <Clock className="h-4 w-4" />
              {getTimeRange(repair.estimatedTime.beginner, repair.estimatedTime.experienced)}
            </span>
            {isComplete && (
              <span className="inline-flex items-center gap-1.5 text-sm text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                <CheckCircle2 className="h-4 w-4" />
                Completed
              </span>
            )}
          </div>
          <p className="text-gray-600">{repair.shortDescription}</p>

          {/* Wake Lock Toggle */}
          <button
            onClick={() => (wakeLockActive ? releaseWakeLock() : requestWakeLock())}
            className={`mt-4 text-sm px-3 py-1.5 rounded-lg transition-colors ${
              wakeLockActive
                ? 'bg-blue-100 text-blue-700'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {wakeLockActive ? 'Screen stays on' : 'Keep screen on'}
          </button>
        </header>

        {/* Tools Section (Collapsible) */}
        <section className="mb-8">
          <button
            onClick={() => setShowTools(!showTools)}
            className="w-full flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-gray-200"
          >
            <div className="flex items-center gap-3">
              <Wrench className="h-5 w-5 text-gray-600" />
              <span className="font-medium text-gray-900">
                Tools Needed ({repair.tools.length})
              </span>
            </div>
            <span className="text-sm text-blue-600">
              {showTools ? 'Hide' : 'Show'}
            </span>
          </button>
          {showTools && (
            <div className="mt-4">
              <ToolsList tools={repair.tools} />
            </div>
          )}
        </section>

        {/* Parts Section */}
        {repair.parts.length > 0 && (
          <section className="mb-8 p-4 bg-amber-50 border border-amber-200 rounded-xl">
            <h3 className="font-medium text-amber-900 mb-2 flex items-center gap-2">
              <ListChecks className="h-5 w-5" />
              Parts Needed
            </h3>
            <ul className="space-y-1">
              {repair.parts.map((part, index) => (
                <li key={index} className="text-amber-800">
                  <span className="font-medium">{part.name}</span>
                  {part.specifications && (
                    <span className="text-amber-700"> — {part.specifications}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Step Content */}
        <section
          className="mb-8"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <StepContent step={currentStepData} repairId={repair.id} />
        </section>

        {/* Step Navigation */}
        <section className="mb-12">
          <StepNavigator
            currentStep={currentStep}
            totalSteps={repair.steps.length}
            onPrevious={() => setCurrentStep((s) => Math.max(1, s - 1))}
            onNext={() => setCurrentStep((s) => Math.min(repair.steps.length, s + 1))}
            onJumpToStep={setCurrentStep}
          />
        </section>

        {/* Completion Section */}
        {currentStep === repair.steps.length && (
          <section className="mb-12 p-6 bg-white rounded-2xl shadow-sm border border-gray-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              {allStepsComplete ? 'Great job!' : 'Almost done!'}
            </h3>
            {allStepsComplete ? (
              <>
                <p className="text-gray-600 mb-4">
                  You've completed all the steps. Mark this repair as complete to track your progress.
                </p>
                {!isComplete && (
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={() => markRepairComplete(repair.id)}
                  >
                    <CheckCircle2 className="h-5 w-5" />
                    Mark Repair Complete
                  </Button>
                )}
              </>
            ) : (
              <p className="text-gray-600">
                You've completed {completedStepsCount} of {repair.steps.length} steps.
                Check off the remaining steps above to finish.
              </p>
            )}
          </section>
        )}

        {/* Common Mistakes */}
        {repair.commonMistakes.length > 0 && (
          <section className="mb-12">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              Common Mistakes to Avoid
            </h3>
            <ul className="space-y-3">
              {repair.commonMistakes.map((mistake, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 p-4 bg-amber-50 rounded-xl"
                >
                  <span className="text-amber-600 font-bold">✕</span>
                  <span className="text-amber-900">{mistake}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Troubleshooting */}
        {repair.troubleshooting.length > 0 && (
          <section className="mb-12">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Troubleshooting</h3>
            <div className="space-y-4">
              {repair.troubleshooting.map((item, index) => (
                <div key={index} className="p-4 bg-white rounded-xl shadow-sm border border-gray-200">
                  <p className="font-medium text-gray-900 mb-2">
                    Problem: {item.problem}
                  </p>
                  <p className="text-gray-600">
                    <span className="font-medium text-emerald-600">Solution:</span> {item.solution}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Repairs */}
        {relatedRepairData.length > 0 && (
          <section>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Related Repairs</h3>
            <div className="grid gap-4">
              {relatedRepairData.map((related) => (
                <Link
                  key={related!.id}
                  to={`/repairs/${related!.slug}`}
                  className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-200 hover:border-blue-300 transition-colors"
                >
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                    <Wrench className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{related!.title}</h4>
                    <p className="text-sm text-gray-600">{related!.shortDescription}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
