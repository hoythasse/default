import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, ChevronRight, RotateCcw, Wrench } from 'lucide-react';
import { symptoms, getRepairById } from '../data/repairs';
import { DifficultyBadge } from '../components/repair/DifficultyBadge';
import { Button } from '../components/common/Button';
import { getTimeRange } from '../utils/helpers';

export function DiagnosticTool() {
  const [selectedSymptom, setSelectedSymptom] = useState<string | null>(null);

  const selectedSymptomData = symptoms.find((s) => s.id === selectedSymptom);
  const suggestedRepairs = selectedSymptomData?.suggestedRepairs
    .map((id) => getRepairById(id))
    .filter(Boolean);

  const reset = () => setSelectedSymptom(null);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 text-center">
          <div className="mx-auto w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
            <HelpCircle className="h-8 w-8" />
          </div>
          <h1 className="text-3xl font-bold mb-4">What's Wrong With Your Bike?</h1>
          <p className="text-blue-100 max-w-xl mx-auto">
            Select the symptom that best describes your problem, and we'll suggest the right repair guide.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        {!selectedSymptom ? (
          /* Symptom Selection */
          <div className="space-y-3">
            <h2 className="text-lg font-medium text-gray-900 mb-4">
              Select your symptom:
            </h2>
            {symptoms.map((symptom) => (
              <button
                key={symptom.id}
                onClick={() => setSelectedSymptom(symptom.id)}
                className="w-full flex items-center justify-between p-5 bg-white rounded-xl shadow-sm border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all text-left group"
              >
                <span className="text-gray-900 group-hover:text-blue-700 font-medium">
                  {symptom.description}
                </span>
                <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-blue-600" />
              </button>
            ))}
          </div>
        ) : (
          /* Results */
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-medium text-gray-900">
                Suggested Repairs
              </h2>
              <button
                onClick={reset}
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800"
              >
                <RotateCcw className="h-4 w-4" />
                Start Over
              </button>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
              <p className="text-blue-800">
                <span className="font-medium">Your symptom:</span>{' '}
                {selectedSymptomData?.description}
              </p>
            </div>

            <div className="space-y-4">
              {suggestedRepairs && suggestedRepairs.length > 0 ? (
                suggestedRepairs.map((repair, index) => (
                  <Link
                    key={repair!.id}
                    to={`/repairs/${repair!.slug}`}
                    className="block bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md hover:border-blue-300 transition-all"
                  >
                    <div className="p-5">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                          <span className="text-blue-600 font-bold text-lg">
                            {index + 1}
                          </span>
                        </div>
                        <div className="flex-grow min-w-0">
                          <h3 className="font-semibold text-gray-900 mb-1">
                            {repair!.title}
                          </h3>
                          <p className="text-sm text-gray-600 mb-3">
                            {repair!.shortDescription}
                          </p>
                          <div className="flex items-center gap-3">
                            <DifficultyBadge
                              difficulty={repair!.difficulty}
                              size="sm"
                            />
                            <span className="text-sm text-gray-500">
                              {getTimeRange(
                                repair!.estimatedTime.beginner,
                                repair!.estimatedTime.experienced
                              )}
                            </span>
                          </div>
                        </div>
                        <ChevronRight className="h-5 w-5 text-gray-400 flex-shrink-0" />
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="text-center py-8">
                  <Wrench className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600">
                    No specific guides for this symptom yet.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-8 p-6 bg-gray-100 rounded-xl">
              <h3 className="font-medium text-gray-900 mb-2">
                Still not sure?
              </h3>
              <p className="text-gray-600 mb-4">
                Browse all our repair guides or search for something specific.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/repairs">
                  <Button variant="primary">Browse All Guides</Button>
                </Link>
                <Link to="/tools">
                  <Button variant="outline">View Tool Glossary</Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
