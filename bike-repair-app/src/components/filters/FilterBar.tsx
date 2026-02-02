import { Filter, X } from 'lucide-react';
import type { Difficulty, Category } from '../../types';
import { difficultyConfig, categoryConfig } from '../../utils/helpers';

interface FilterBarProps {
  selectedDifficulty: Difficulty | null;
  selectedCategory: Category | null;
  selectedMaxTime: number | null;
  onDifficultyChange: (difficulty: Difficulty | null) => void;
  onCategoryChange: (category: Category | null) => void;
  onMaxTimeChange: (maxTime: number | null) => void;
  onClearAll: () => void;
}

export function FilterBar({
  selectedDifficulty,
  selectedCategory,
  selectedMaxTime,
  onDifficultyChange,
  onCategoryChange,
  onMaxTimeChange,
  onClearAll,
}: FilterBarProps) {
  const hasFilters = selectedDifficulty || selectedCategory || selectedMaxTime;

  const difficulties: Difficulty[] = ['beginner', 'intermediate', 'advanced'];
  const categories: Category[] = ['wheels', 'drivetrain', 'brakes', 'cleaning', 'cables'];
  const timeOptions = [
    { value: 15, label: 'Under 15 min' },
    { value: 30, label: 'Under 30 min' },
    { value: 60, label: 'Under 1 hour' },
  ];

  return (
    <div className="space-y-4">
      {/* Filter Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-gray-700">
          <Filter className="h-5 w-5" />
          <span className="font-medium">Filters</span>
        </div>
        {hasFilters && (
          <button
            onClick={onClearAll}
            className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
          >
            <X className="h-4 w-4" />
            Clear all
          </button>
        )}
      </div>

      {/* Filter Groups */}
      <div className="flex flex-wrap gap-6">
        {/* Difficulty Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-2">
            Difficulty
          </label>
          <div className="flex flex-wrap gap-2">
            {difficulties.map((difficulty) => (
              <button
                key={difficulty}
                onClick={() =>
                  onDifficultyChange(
                    selectedDifficulty === difficulty ? null : difficulty
                  )
                }
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  selectedDifficulty === difficulty
                    ? `${difficultyConfig[difficulty].bgColor} ${difficultyConfig[difficulty].color} ring-2 ring-offset-1 ring-current`
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {difficultyConfig[difficulty].label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-2">
            Category
          </label>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() =>
                  onCategoryChange(selectedCategory === category ? null : category)
                }
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-100 text-blue-700 ring-2 ring-offset-1 ring-blue-500'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {categoryConfig[category].label}
              </button>
            ))}
          </div>
        </div>

        {/* Time Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-2">
            Time Required
          </label>
          <div className="flex flex-wrap gap-2">
            {timeOptions.map((option) => (
              <button
                key={option.value}
                onClick={() =>
                  onMaxTimeChange(selectedMaxTime === option.value ? null : option.value)
                }
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  selectedMaxTime === option.value
                    ? 'bg-blue-100 text-blue-700 ring-2 ring-offset-1 ring-blue-500'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
