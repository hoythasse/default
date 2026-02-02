import { useState, useMemo } from 'react';
import { repairs } from '../data/repairs';
import { RepairCard } from '../components/repair/RepairCard';
import { SearchBar } from '../components/common/SearchBar';
import { FilterBar } from '../components/filters/FilterBar';
import type { Difficulty, Category } from '../types';
import { Bike } from 'lucide-react';

export function RepairLibrary() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedMaxTime, setSelectedMaxTime] = useState<number | null>(null);

  const filteredRepairs = useMemo(() => {
    return repairs.filter((repair) => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
          repair.title.toLowerCase().includes(query) ||
          repair.shortDescription.toLowerCase().includes(query) ||
          repair.tags.some((tag) => tag.toLowerCase().includes(query));
        if (!matchesSearch) return false;
      }

      // Difficulty filter
      if (selectedDifficulty && repair.difficulty !== selectedDifficulty) {
        return false;
      }

      // Category filter
      if (selectedCategory && repair.category !== selectedCategory) {
        return false;
      }

      // Time filter (use beginner time as the reference)
      if (selectedMaxTime && repair.estimatedTime.beginner > selectedMaxTime) {
        return false;
      }

      return true;
    });
  }, [searchQuery, selectedDifficulty, selectedCategory, selectedMaxTime]);

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedDifficulty(null);
    setSelectedCategory(null);
    setSelectedMaxTime(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Repair Guides</h1>
          <p className="text-gray-600">
            {repairs.length} guides to help you maintain your bike
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="mb-6">
            <SearchBar
              placeholder="Search repairs..."
              className="max-w-xl"
            />
          </div>
          <FilterBar
            selectedDifficulty={selectedDifficulty}
            selectedCategory={selectedCategory}
            selectedMaxTime={selectedMaxTime}
            onDifficultyChange={setSelectedDifficulty}
            onCategoryChange={setSelectedCategory}
            onMaxTimeChange={setSelectedMaxTime}
            onClearAll={clearAllFilters}
          />
        </div>

        {/* Results */}
        {filteredRepairs.length > 0 ? (
          <>
            <p className="text-sm text-gray-600 mb-4">
              Showing {filteredRepairs.length} of {repairs.length} guides
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRepairs.map((repair) => (
                <RepairCard key={repair.id} repair={repair} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <Bike className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No repairs found
            </h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your filters or search terms
            </p>
            <button
              onClick={clearAllFilters}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
