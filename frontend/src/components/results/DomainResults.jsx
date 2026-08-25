import React from 'react';
import ResultSection from '../ResultSection';
import InfoItem from '../InfoItem';

const DomainResults = ({ data, expandedSections, toggleSection }) => {
  if (!data) return null;

  return (
    <div className="space-y-4">
      {/* Subdomains */}
      <ResultSection
        title="Subdomains Found"
        count={data.subdomains?.length || 0}
        expanded={expandedSections.subdomains}
        toggle={() => toggleSection('subdomains')}
      >
        <div className="space-y-2">
          {data.subdomains?.map((sub, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-gray-900 rounded border border-gray-700">
              <span className="font-mono text-sm text-white">{sub}</span>
              <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-semibold">
                Active
              </span>
            </div>
          )) || <p className="text-gray-400">No subdomains found</p>}
        </div>
      </ResultSection>

      {/* Open Ports */}
      <ResultSection
        title="Open Ports"
        count={data.ports?.length || 0}
        expanded={expandedSections.ports}
        toggle={() => toggleSection('ports')}
      >
        <div className="space-y-2">
          {data.ports?.map((port, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-gray-900 rounded border border-gray-700">
              <div>
                <span className="font-bold text-white">Port {port.port}</span>
                <span className="ml-2 text-gray-400">({port.service})</span>
              </div>
              <span className={`px-2 py-1 rounded text-xs font-semibold ${
                port.status === 'open' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}>
                {port.status?.toUpperCase()}
              </span>
            </div>
          )) || <p className="text-gray-400">No open ports detected</p>}
        </div>
      </ResultSection>

      {/* SSL Certificate */}
      {data.ssl && (
        <ResultSection
          title="SSL Certificate"
          expanded={expandedSections.ssl}
          toggle={() => toggleSection('ssl')}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InfoItem label="Issuer" value={data.ssl.issuer} />
            <InfoItem label="Algorithm" value={data.ssl.algorithm} />
            <InfoItem label="Valid From" value={data.ssl.validFrom} />
            <InfoItem label="Valid To" value={data.ssl.validTo} />
          </div>
        </ResultSection>
      )}

      {/* Technology Stack */}
      {data.technology && (
        <ResultSection
          title="Technology Stack"
          expanded={expandedSections.tech}
          toggle={() => toggleSection('tech')}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InfoItem label="Server" value={data.technology.server} />
            <InfoItem label="CMS" value={data.technology.cms} />
            <InfoItem label="Framework" value={data.technology.framework} />
            <InfoItem label="Language" value={data.technology.language} />
          </div>
        </ResultSection>
      )}

      {/* Server Headers */}
      {data.headers && (
        <ResultSection
          title="Server Headers"
          expanded={expandedSections.headers}
          toggle={() => toggleSection('headers')}
        >
          <div className="space-y-2">
            {Object.entries(data.headers).map(([key, value]) => (
              <div key={key} className="p-3 bg-gray-900 rounded border border-gray-700">
                <div className="text-xs text-purple-400 mb-1 font-mono">{key}</div>
                <div className="text-sm text-white font-mono">{value}</div>
              </div>
            ))}
          </div>
        </ResultSection>
      )}
    </div>
  );
};

export default DomainResults;