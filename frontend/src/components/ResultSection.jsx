import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const ResultSection = ({ title, count, children, expanded, toggle }) => {
  return (
    <div className="border border-gray-700 rounded-lg overflow-hidden mb-4">
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between p-4 bg-gray-900 hover:bg-gray-850 transition-colors text-left"
      >
        <div className="flex items-center gap-2">
          <h3 className="font-bold text-lg text-white">{title}</h3>
          {count !== undefined && (
            <span className="px-2 py-1 bg-purple-600 rounded text-xs text-white font-semibold">
              {count}
            </span>
          )}
        </div>
        {expanded ? (
          <ChevronUp className="w-5 h-5 text-gray-400" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-400" />
        )}
      </button>
      {expanded && (
        <div className="p-4 bg-gray-800">
          {children}
        </div>
      )}
    </div>
  );
};

export default ResultSection;