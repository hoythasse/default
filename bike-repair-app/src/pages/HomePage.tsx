import { Link } from 'react-router-dom';
import { ArrowRight, Wrench, Clock, CheckCircle, HelpCircle } from 'lucide-react';
import { repairs } from '../data/repairs';
import { RepairCard } from '../components/repair/RepairCard';
import { SearchBar } from '../components/common/SearchBar';
import { Button } from '../components/common/Button';

export function HomePage() {
  // Featured repairs - most common/essential ones
  const featuredRepairs = repairs.filter((r) =>
    ['flat-tire-repair', 'chain-cleaning', 'brake-adjustment-rim'].includes(r.id)
  );

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Fix Your Bike
              <span className="block text-blue-200">With Confidence</span>
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto mb-8">
              Step-by-step repair guides for every cyclist. From fixing a flat to tuning your gears,
              we'll walk you through it.
            </p>

            {/* Search Bar */}
            <div className="max-w-xl mx-auto mb-8">
              <SearchBar
                placeholder="Search for a repair (e.g., 'flat tire', 'brakes')"
                className="shadow-lg"
              />
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/repairs">
                <Button variant="secondary" size="lg">
                  Browse All Guides
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/diagnostic">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/30 text-white hover:bg-white/10"
                >
                  <HelpCircle className="h-5 w-5" />
                  What's Wrong With My Bike?
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Wave decoration */}
        <div className="h-16 bg-gray-50 relative -mb-1">
          <svg
            className="absolute bottom-full w-full text-gray-50"
            viewBox="0 0 1440 48"
            fill="currentColor"
            preserveAspectRatio="none"
          >
            <path d="M0,48 L1440,48 L1440,0 C1440,0 1140,48 720,48 C300,48 0,0 0,0 L0,48 Z" />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="mx-auto w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
                <Wrench className="h-7 w-7 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Step-by-Step Guides
              </h3>
              <p className="text-gray-600">
                Clear instructions with images for every step. No confusion, no guesswork.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mb-4">
                <Clock className="h-7 w-7 text-emerald-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Time Estimates
              </h3>
              <p className="text-gray-600">
                Know how long each repair takes before you start. Plan your maintenance.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center mb-4">
                <CheckCircle className="h-7 w-7 text-amber-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Track Progress
              </h3>
              <p className="text-gray-600">
                Mark completed steps, pick up where you left off, and build your skills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Repairs */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Most Common Repairs
              </h2>
              <p className="text-gray-600 mt-1">
                Start here—these are the repairs every cyclist should know
              </p>
            </div>
            <Link
              to="/repairs"
              className="hidden sm:flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium"
            >
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredRepairs.map((repair) => (
              <RepairCard key={repair.id} repair={repair} />
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link to="/repairs">
              <Button variant="outline">
                View All Guides <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Not Sure What's Wrong?
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Use our diagnostic tool to describe your problem and we'll suggest the right repair guide.
          </p>
          <Link to="/diagnostic">
            <Button variant="secondary" size="lg">
              <HelpCircle className="h-5 w-5" />
              Start Diagnosis
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
