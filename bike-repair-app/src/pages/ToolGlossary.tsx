import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Wrench, DollarSign } from 'lucide-react';
import { toolGlossary } from '../data/tools';

export function ToolGlossary() {
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();

  // Scroll to tool if hash is present
  useEffect(() => {
    if (location.hash) {
      const toolId = location.hash.slice(1);
      const element = document.getElementById(toolId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          element.classList.add('ring-2', 'ring-blue-500');
          setTimeout(() => {
            element.classList.remove('ring-2', 'ring-blue-500');
          }, 2000);
        }, 100);
      }
    }
  }, [location.hash]);

  const filteredTools = toolGlossary.filter((tool) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      tool.name.toLowerCase().includes(query) ||
      tool.description.toLowerCase().includes(query) ||
      tool.uses.some((use) => use.toLowerCase().includes(query))
    );
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Tool Glossary</h1>
          <p className="text-gray-600">
            Essential tools for bicycle maintenance. Learn what each tool does and when you need it.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Search */}
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tools..."
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Tools List */}
        <div className="space-y-4">
          {filteredTools.map((tool) => (
            <article
              key={tool.id}
              id={tool.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-300"
            >
              <div className="p-6">
                <div className="flex items-start gap-4">
                  {/* Tool Image Placeholder */}
                  <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Wrench className="h-10 w-10 text-gray-400" />
                  </div>

                  <div className="flex-grow min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <h2 className="text-xl font-semibold text-gray-900">{tool.name}</h2>
                      <span className="inline-flex items-center gap-1 text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full flex-shrink-0">
                        <DollarSign className="h-3.5 w-3.5" />
                        {tool.priceRange}
                      </span>
                    </div>

                    <p className="text-gray-600 mt-2">{tool.description}</p>

                    <div className="mt-4">
                      <h3 className="text-sm font-medium text-gray-700 mb-2">Common Uses:</h3>
                      <div className="flex flex-wrap gap-2">
                        {tool.uses.map((use, index) => (
                          <span
                            key={index}
                            className="text-sm bg-blue-50 text-blue-700 px-3 py-1 rounded-full"
                          >
                            {use}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}

          {filteredTools.length === 0 && (
            <div className="text-center py-12">
              <Wrench className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600">No tools found matching "{searchQuery}"</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
