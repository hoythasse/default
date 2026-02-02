import { Link } from 'react-router-dom';
import { Clock, Wrench, ChevronRight, CheckCircle } from 'lucide-react';
import type { Repair } from '../../types';
import { DifficultyBadge } from './DifficultyBadge';
import { getTimeRange, categoryConfig } from '../../utils/helpers';
import { useApp } from '../../context/AppContext';

interface RepairCardProps {
  repair: Repair;
}

export function RepairCard({ repair }: RepairCardProps) {
  const { isRepairComplete, getCompletedStepsCount } = useApp();
  const isComplete = isRepairComplete(repair.id);
  const completedSteps = getCompletedStepsCount(repair.id, repair.steps.length);
  const hasProgress = completedSteps > 0 && !isComplete;

  return (
    <Link
      to={`/repairs/${repair.slug}`}
      className="group block bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden border border-gray-100"
    >
      {/* Image placeholder */}
      <div className="aspect-video bg-gradient-to-br from-blue-50 to-blue-100 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <Wrench className="h-16 w-16 text-blue-200" />
        </div>
        {isComplete && (
          <div className="absolute top-3 right-3 bg-emerald-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
            <CheckCircle className="h-3 w-3" />
            Completed
          </div>
        )}
        {hasProgress && (
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-3">
            <div className="flex items-center gap-2">
              <div className="flex-grow h-1.5 bg-white/30 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white rounded-full"
                  style={{ width: `${(completedSteps / repair.steps.length) * 100}%` }}
                />
              </div>
              <span className="text-white text-xs font-medium">
                {completedSteps}/{repair.steps.length}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
            {repair.title}
          </h3>
          <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-blue-600 transition-colors flex-shrink-0 mt-0.5" />
        </div>

        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {repair.shortDescription}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <DifficultyBadge difficulty={repair.difficulty} size="sm" />
          <span className="inline-flex items-center gap-1 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
            <Clock className="h-3 w-3" />
            {getTimeRange(repair.estimatedTime.beginner, repair.estimatedTime.experienced)}
          </span>
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
            {categoryConfig[repair.category].label}
          </span>
        </div>
      </div>
    </Link>
  );
}
