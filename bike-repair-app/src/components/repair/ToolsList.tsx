import { Link } from 'react-router-dom';
import type { Tool } from '../../types';
import { Wrench, ExternalLink, Info } from 'lucide-react';

interface ToolsListProps {
  tools: Tool[];
  compact?: boolean;
}

export function ToolsList({ tools, compact = false }: ToolsListProps) {
  if (compact) {
    return (
      <div className="flex flex-wrap gap-2">
        {tools.map((tool) => (
          <div
            key={tool.id}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm ${
              tool.required
                ? 'bg-blue-50 text-blue-700'
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            <Wrench className="h-3.5 w-3.5" />
            {tool.name}
            {!tool.required && (
              <span className="text-xs opacity-70">(optional)</span>
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tools.map((tool) => (
        <div
          key={tool.id}
          className={`flex items-start gap-4 p-4 rounded-xl ${
            tool.required ? 'bg-blue-50' : 'bg-gray-50'
          }`}
        >
          <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
            <Wrench className="h-6 w-6 text-gray-400" />
          </div>
          <div className="flex-grow min-w-0">
            <div className="flex items-center gap-2">
              <h4 className="font-medium text-gray-900">{tool.name}</h4>
              {!tool.required && (
                <span className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">
                  Optional
                </span>
              )}
            </div>
            {tool.substitution && (
              <p className="text-sm text-gray-600 mt-1 flex items-start gap-1">
                <Info className="h-4 w-4 flex-shrink-0 mt-0.5" />
                <span>Substitute: {tool.substitution}</span>
              </p>
            )}
            <Link
              to={`/tools#${tool.id}`}
              className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 mt-2"
            >
              Learn more <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
