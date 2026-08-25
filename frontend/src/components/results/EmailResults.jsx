import React from 'react';
import { Shield, AlertTriangle } from 'lucide-react';
import ResultSection from '../ResultSection';

const EmailResults = ({ data, expandedSections, toggleSection }) => {
  if (!data) return null;

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'critical': return 'bg-red-100 text-red-700';
      case 'high': return 'bg-orange-100 text-orange-700';
      case 'medium': return 'bg-yellow-100 text-yellow-700';
      case 'low': return 'bg-blue-100 text-blue-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getRiskColor = (score) => {
    if (score >= 80) return 'text-red-600';
    if (score >= 50) return 'text-orange-600';
    if (score >= 30) return 'text-yellow-600';
    return 'text-green-600';
  };

  return (
    <div className="space-y-4">
      {/* Risk Overview */}
      <div className={`p-6 rounded-lg border-2 ${
        data.breached 
          ? 'bg-gradient-to-r from-red-50 to-orange-50 border-red-200' 
          : 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200'
      }`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            {data.breached ? (
              <AlertTriangle className="w-8 h-8 text-red-600" />
            ) : (
              <Shield className="w-8 h-8 text-green-600" />
            )}
            <div>
              <h3 className={`text-xl font-bold ${data.breached ? 'text-red-900' : 'text-green-900'}`}>
                {data.breached ? 'Breach Detected' : 'No Breaches Found'}
              </h3>
              <p className={data.breached ? 'text-red-700' : 'text-green-700'}>
                {data.breached 
                  ? `Email found in ${data.breachCount || 0} data breaches`
                  : 'This email has not been found in any known data breaches'
                }
              </p>
            </div>
          </div>
          {data.riskScore !== undefined && (
            <div className="text-right">
              <div className={`text-3xl font-bold ${getRiskColor(data.riskScore)}`}>
                {data.riskScore}
              </div>
              <div className="text-sm text-gray-700">Risk Score</div>
            </div>
          )}
        </div>
      </div>

      {/* Breach History */}
      {data.breaches && data.breaches.length > 0 && (
        <ResultSection
          title="Breach History"
          count={data.breaches.length}
          expanded={expandedSections.breaches}
          toggle={() => toggleSection('breaches')}
        >
          <div className="space-y-3">
            {data.breaches.map((breach, i) => (
              <div key={i} className="p-4 bg-gray-900 rounded-lg border border-gray-700">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-bold text-lg text-white">{breach.name}</h4>
                    <p className="text-sm text-gray-400">{breach.date}</p>
                  </div>
                  <span className={`px-3 py-1 rounded text-xs font-semibold ${getSeverityColor(breach.severity)}`}>
                    {breach.severity?.toUpperCase()}
                  </span>
                </div>
                {breach.compromisedData && breach.compromisedData.length > 0 && (
                  <div>
                    <p className="text-sm text-gray-400 mb-2">Compromised Data:</p>
                    <div className="flex flex-wrap gap-2">
                      {breach.compromisedData.map((data, j) => (
                        <span key={j} className="px-2 py-1 bg-red-900 bg-opacity-30 text-red-300 rounded text-xs border border-red-700">
                          {data}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {breach.description && (
                  <p className="text-sm text-gray-300 mt-3 p-2 bg-gray-800 rounded">
                    {breach.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </ResultSection>
      )}

      {/* Paste Exposures */}
      {data.pasteExposures !== undefined && data.pasteExposures > 0 && (
        <div className="p-4 bg-yellow-900 bg-opacity-20 border border-yellow-700 rounded-lg">
          <div className="flex items-center gap-2 text-yellow-400">
            <AlertTriangle className="w-5 h-5" />
            <span className="font-semibold">
              Found in {data.pasteExposures} paste site(s)
            </span>
          </div>
          <p className="text-sm text-yellow-300 mt-2">
            This email has been found on public paste sites, which may indicate exposure in data dumps.
          </p>
        </div>
      )}
    </div>
  );
};

export default EmailResults;