import React from 'react';
import { ExternalLink, CheckCircle, XCircle } from 'lucide-react';
import ResultSection from '../ResultSection';

const UsernameResults = ({ data, expandedSections, toggleSection }) => {
  // Safety checks
  if (!data) {
    return (
      <div className="text-center py-8 text-gray-400">
        <p>No data available</p>
      </div>
    );
  }

  // Ensure foundOn is an array
  const platforms = Array.isArray(data.foundOn) ? data.foundOn : [];
  const totalFound = data.totalFound || platforms.filter(p => p.status === 'found').length;
  const totalSearched = data.totalSearched || platforms.length;

  return (
    <div className="space-y-4">
      {/* Statistics */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-green-900 bg-opacity-20 border border-green-700 rounded-lg">
          <div className="text-3xl font-bold text-green-400">{totalFound}</div>
          <div className="text-sm text-green-300">Platforms Found</div>
        </div>
        <div className="p-4 bg-blue-900 bg-opacity-20 border border-blue-700 rounded-lg">
          <div className="text-3xl font-bold text-blue-400">{totalSearched}</div>
          <div className="text-sm text-blue-300">Total Searched</div>
        </div>
      </div>

      {/* Platform Presence */}
      <ResultSection
        title="Platform Presence"
        count={platforms.length}
        expanded={expandedSections?.platforms || false}
        toggle={() => toggleSection('platforms')}
      >
        {platforms.length > 0 ? (
          <div className="space-y-2">
            {platforms.map((platform, i) => {
              // Safety check for each platform
              const isFound = platform?.status === 'found';
              const platformName = platform?.platform || 'Unknown Platform';
              const platformUrl = platform?.url || '';
              const followers = platform?.followers;
              const karma = platform?.karma;

              return (
                <div
                  key={i}
                  className={`flex items-center justify-between p-3 rounded border ${
                    isFound
                      ? 'bg-green-900 bg-opacity-20 border-green-700'
                      : 'bg-gray-900 border-gray-700'
                  }`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      {isFound ? (
                        <CheckCircle className="w-4 h-4 text-green-400" />
                      ) : (
                        <XCircle className="w-4 h-4 text-gray-500" />
                      )}
                      <span className="font-bold text-white">{platformName}</span>
                    </div>
                    {isFound && platformUrl && (
                      <a
                        href={platformUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1 mt-1 ml-6 break-all"
                      >
                        <span className="truncate max-w-xs">{platformUrl}</span>
                        <ExternalLink className="w-3 h-3 flex-shrink-0" />
                      </a>
                    )}
                  </div>
                  <div className="text-right ml-4 flex-shrink-0">
                    {isFound ? (
                      <div className="space-y-1">
                        <span className="px-2 py-1 bg-green-600 text-white rounded text-xs font-semibold block">
                          FOUND
                        </span>
                        {followers !== undefined && followers !== null && (
                          <div className="text-xs text-gray-400">
                            {Number(followers).toLocaleString()} followers
                          </div>
                        )}
                        {karma !== undefined && karma !== null && (
                          <div className="text-xs text-gray-400">
                            {Number(karma).toLocaleString()} karma
                          </div>
                        )}
                      </div>
                    ) : (
                      <span className="px-2 py-1 bg-gray-700 text-gray-400 rounded text-xs">
                        NOT FOUND
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-400">
            <p>No platforms data available</p>
          </div>
        )}
      </ResultSection>

      {/* Additional Info if available */}
      {data.username && (
        <div className="p-4 bg-purple-900 bg-opacity-20 border border-purple-700 rounded-lg">
          <div className="text-sm text-purple-300">
            <span className="font-semibold">Searched Username:</span> {data.username}
          </div>
        </div>
      )}
    </div>
  );
};

export default UsernameResults;