import React from 'react';
import { Database, TrendingUp, AlertCircle } from 'lucide-react';
import ResultSection from '../ResultSection';

const SocialResults = ({ data, expandedSections = {}, toggleSection }) => {
  // Safety check
  if (!data) {
    return (
      <div className="text-center py-8 text-gray-400">
        <p>No data available</p>
      </div>
    );
  }

  // Ensure profiles is an array
  const profiles = Array.isArray(data.profiles) ? data.profiles : [];
  
  // Safe access to AI summary
  const aiSummary = data.aiSummary || null;

  // Safe toggle function
  const safeToggle = (section) => {
    if (typeof toggleSection === 'function') {
      toggleSection(section);
    }
  };

  return (
    <div className="space-y-4">
      {/* Social Profiles */}
      {profiles.length > 0 && (
        <ResultSection
          title="Social Profiles"
          count={profiles.length}
          expanded={expandedSections.profiles || false}
          toggle={() => safeToggle('profiles')}
        >
          <div className="space-y-4">
            {profiles.map((profile, i) => {
              // Safety checks for profile data
              if (!profile) return null;

              const platform = profile.platform || 'Unknown Platform';
              const isPublic = profile.public !== false;
              const isVerified = profile.verified === true;
              const bio = profile.bio || null;
              const url = profile.url || null;
              
              return (
                <div 
                  key={i} 
                  className="p-4 bg-gray-900 rounded-lg border border-gray-700"
                >
                  {/* Profile Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-bold text-lg flex items-center gap-2 text-white">
                        {platform}
                        {isVerified && (
                          <span className="text-blue-500" title="Verified Account">✓</span>
                        )}
                      </h4>
                      <p className="text-sm text-gray-400">
                        {isPublic ? 'Public Profile' : 'Private Profile'}
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-green-600 text-white rounded text-xs font-semibold">
                      FOUND
                    </span>
                  </div>
                  
                  {/* Bio */}
                  {bio && (
                    <p className="text-sm text-gray-300 mb-3 p-3 bg-gray-800 rounded border border-gray-700">
                      {bio}
                    </p>
                  )}
                  
                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {/* Followers */}
                    {(profile.followers !== undefined && profile.followers !== null) && (
                      <StatCard 
                        value={profile.followers} 
                        label="Followers" 
                      />
                    )}
                    
                    {/* Following */}
                    {(profile.following !== undefined && profile.following !== null) && (
                      <StatCard 
                        value={profile.following} 
                        label="Following" 
                      />
                    )}
                    
                    {/* Posts */}
                    {(profile.posts !== undefined && profile.posts !== null) && (
                      <StatCard 
                        value={profile.posts} 
                        label="Posts" 
                      />
                    )}
                    
                    {/* Tweets */}
                    {(profile.tweets !== undefined && profile.tweets !== null) && (
                      <StatCard 
                        value={profile.tweets} 
                        label="Tweets" 
                      />
                    )}
                    
                    {/* Connections */}
                    {(profile.connections !== undefined && profile.connections !== null) && (
                      <StatCard 
                        value={profile.connections} 
                        label="Connections" 
                      />
                    )}

                    {/* Karma (Reddit) */}
                    {(profile.karma !== undefined && profile.karma !== null) && (
                      <StatCard 
                        value={profile.karma} 
                        label="Karma" 
                      />
                    )}
                  </div>

                  {/* Professional Info (LinkedIn) */}
                  {(profile.position || profile.company) && (
                    <div className="mt-3 p-3 bg-gray-800 rounded border border-gray-700">
                      {profile.position && (
                        <div className="text-sm font-semibold text-white">{profile.position}</div>
                      )}
                      {profile.company && (
                        <div className="text-xs text-gray-400">{profile.company}</div>
                      )}
                    </div>
                  )}

                  {/* Profile URL */}
                  {url && (
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-400 hover:text-blue-300 mt-2 block break-all"
                    >
                      {url}
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </ResultSection>
      )}

      {/* AI Intelligence Summary */}
      {aiSummary && (
        <ResultSection
          title="AI Intelligence Summary"
          expanded={expandedSections.ai || false}
          toggle={() => safeToggle('ai')}
        >
          <div className="space-y-4">
            {/* Overview */}
            {aiSummary.overview && (
              <div className="p-4 bg-gradient-to-r from-purple-900 to-blue-900 bg-opacity-30 border border-purple-700 rounded-lg">
                <h4 className="font-bold mb-2 flex items-center gap-2 text-white">
                  <Database className="w-4 h-4" />
                  Overview
                </h4>
                <p className="text-sm text-gray-300">{aiSummary.overview}</p>
              </div>
            )}

            {/* Engagement */}
            {aiSummary.engagement && (
              <div className="p-4 bg-blue-900 bg-opacity-20 border border-blue-700 rounded-lg">
                <h4 className="font-bold mb-2 flex items-center gap-2 text-white">
                  <TrendingUp className="w-4 h-4" />
                  Engagement Analysis
                </h4>
                <p className="text-sm text-gray-300">{aiSummary.engagement}</p>
              </div>
            )}

            {/* Interests */}
            {aiSummary.interests && Array.isArray(aiSummary.interests) && aiSummary.interests.length > 0 && (
              <div className="p-4 bg-green-900 bg-opacity-20 border border-green-700 rounded-lg">
                <h4 className="font-bold mb-2 text-white">Detected Interests</h4>
                <div className="flex flex-wrap gap-2">
                  {aiSummary.interests.map((interest, i) => (
                    <span 
                      key={i} 
                      className="px-3 py-1 bg-green-700 bg-opacity-50 text-green-200 rounded-full text-sm border border-green-600"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Risk Assessment */}
            {aiSummary.riskLevel && (
              <div className="p-4 bg-yellow-900 bg-opacity-20 border border-yellow-700 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold flex items-center gap-2 text-white">
                    <AlertCircle className="w-4 h-4" />
                    Risk Assessment
                  </h4>
                  <span 
                    className={`px-3 py-1 rounded font-semibold text-sm ${
                      aiSummary.riskLevel.toLowerCase() === 'low' 
                        ? 'bg-green-600 text-white' 
                        : aiSummary.riskLevel.toLowerCase() === 'medium' 
                        ? 'bg-yellow-600 text-white' 
                        : 'bg-red-600 text-white'
                    }`}
                  >
                    {aiSummary.riskLevel} Risk
                  </span>
                </div>
                
                {aiSummary.recommendations && Array.isArray(aiSummary.recommendations) && aiSummary.recommendations.length > 0 && (
                  <ul className="space-y-2">
                    {aiSummary.recommendations.map((rec, i) => (
                      <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                        <span className="text-yellow-400 flex-shrink-0">▸</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </ResultSection>
      )}

      {/* No data message */}
      {profiles.length === 0 && !aiSummary && (
        <div className="text-center py-12 text-gray-400">
          <AlertCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No social media profiles found</p>
        </div>
      )}
    </div>
  );
};

// Helper component for stat cards
const StatCard = ({ value, label }) => {
  const displayValue = typeof value === 'number' 
    ? value.toLocaleString() 
    : String(value);

  return (
    <div className="text-center p-3 bg-gray-800 rounded border border-gray-700">
      <div className="font-bold text-lg text-white">
        {displayValue}
      </div>
      <div className="text-xs text-gray-400">{label}</div>
    </div>
  );
};

export default SocialResults;