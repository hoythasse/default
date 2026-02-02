import { Link } from 'react-router-dom';
import { Wrench, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Wrench className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">Bike Nerd</span>
            </div>
            <p className="text-sm text-gray-400 max-w-md">
              Your go-to digital companion for bicycle maintenance. Step-by-step guides
              to help you maintain your bike with confidence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/repairs" className="text-sm hover:text-white transition-colors">
                  Repair Guides
                </Link>
              </li>
              <li>
                <Link to="/tools" className="text-sm hover:text-white transition-colors">
                  Tool Glossary
                </Link>
              </li>
              <li>
                <Link to="/diagnostic" className="text-sm hover:text-white transition-colors">
                  Diagnostic Tool
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Repairs */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Popular Repairs</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/repairs/flat-tire-repair" className="text-sm hover:text-white transition-colors">
                  Fix a Flat Tire
                </Link>
              </li>
              <li>
                <Link to="/repairs/chain-cleaning" className="text-sm hover:text-white transition-colors">
                  Clean Your Chain
                </Link>
              </li>
              <li>
                <Link to="/repairs/brake-adjustment-rim" className="text-sm hover:text-white transition-colors">
                  Adjust Brakes
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Bike Nerd. For educational purposes only.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500 flex items-center gap-1">
              Made with <Heart className="h-4 w-4 text-red-500" /> for cyclists
            </span>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-gray-950 py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-gray-600 text-center">
            Disclaimer: These guides are for educational purposes. Always prioritize safety.
            Consult a professional mechanic for complex repairs or if you're unsure.
          </p>
        </div>
      </div>
    </footer>
  );
}
