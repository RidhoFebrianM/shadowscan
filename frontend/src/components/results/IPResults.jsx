import React from 'react';
import { MapPin, Shield, AlertTriangle } from 'lucide-react';
import ResultSection from '../ResultSection';
import InfoItem from '../InfoItem';

const IPResults = ({ data, expandedSections, toggleSection }) => {
  if (!data) return null;

  const getRiskColor = (score) => {
    if (score >= 70) return 'text-red-600';
    if (score >= 40) return 'text-orange-600';
    return 'text-green-600';
  };

  return (
    <div className="space-y-4">
      {/* Location Map Header */}
      {data.location && (
        <div className="p-6 bg-gradient-to-r from-blue-900 to-purple-900 bg-opacity-30 border border-blue-700 rounded-lg">
          <div className="flex items-center gap-3 mb-3">
            <MapPin className="w-8 h-8 text-blue-400" />
            <div>
              <h3 className="text-xl font-bold text-white">
                {data.location.city}, {data.location.country}
              </h3>
              <p className="text-blue-300 text-sm">
                {data.location.latitude?.toFixed(4)}, {data.location.longitude?.toFixed(4)}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Location Information */}
      {data.location && (
        <ResultSection
          title="Location Information"
          expanded={expandedSections.location}
          toggle={() => toggleSection('location')}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InfoItem label="City" value={data.location.city} />
            <InfoItem label="Region" value={data.location.region} />
            <InfoItem
              label="Country"
              value={`${data.location.country} (${data.location.countryCode})`}
            />
            <InfoItem label="Postal Code" value={data.location.postal} />
            <InfoItem label="Latitude" value={data.location.latitude} />
            <InfoItem label="Longitude" value={data.location.longitude} />
            {data.timezone && <InfoItem label="Timezone" value={data.timezone} />}
          </div>
        </ResultSection>
      )}

      {/* Network Information */}
      <ResultSection
        title="Network Information"
        expanded={expandedSections.network}
        toggle={() => toggleSection('network')}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InfoItem label="ISP" value={data.isp} />
          <InfoItem label="ASN" value={data.asn} />
          <InfoItem label="Organization" value={data.organization} />
          {data.connection && <InfoItem label="Connection Type" value={data.connection} />}
        </div>
      </ResultSection>

      {/* Threat Intelligence */}
      {data.threat && (
        <ResultSection
          title="Threat Intelligence"
          expanded={expandedSections.threat}
          toggle={() => toggleSection('threat')}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-900 rounded border border-gray-700">
              <span className="text-white">Tor Exit Node</span>
              <span
                className={`font-semibold ${
                  data.threat.isTor ? 'text-red-400' : 'text-green-400'
                }`}
              >
                {data.threat.isTor ? 'YES' : 'NO'}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-900 rounded border border-gray-700">
              <span className="text-white">Proxy Detected</span>
              <span
                className={`font-semibold ${
                  data.threat.isProxy ? 'text-orange-400' : 'text-green-400'
                }`}
              >
                {data.threat.isProxy ? 'YES' : 'NO'}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-900 rounded border border-gray-700">
              <span className="text-white">VPN Detected</span>
              <span
                className={`font-semibold ${
                  data.threat.isVPN ? 'text-orange-400' : 'text-green-400'
                }`}
              >
                {data.threat.isVPN ? 'YES' : 'NO'}
              </span>
            </div>
            {data.threat.riskScore !== undefined && (
              <div className="p-4 bg-blue-900 bg-opacity-20 border border-blue-700 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-blue-400" />
                    <span className="font-semibold text-white">Risk Score</span>
                  </div>
                  <span className={`text-2xl font-bold ${getRiskColor(data.threat.riskScore)}`}>
                    {data.threat.riskScore}/100
                  </span>
                </div>
              </div>
            )}
          </div>
        </ResultSection>
      )}
    </div>
  );
};

export default IPResults;