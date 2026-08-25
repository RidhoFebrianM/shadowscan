import React from 'react';
import { Globe, Shield, CheckCircle, XCircle } from 'lucide-react';
import ResultSection from '../ResultSection';
import InfoItem from '../InfoItem';

const WebsiteResults = ({ data, expandedSections, toggleSection }) => {
  if (!data) {
    return (
      <div className="text-center py-8 text-gray-400">
        <p>No data available</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Website Header */}
      {data.url && (
        <div className="p-6 bg-gradient-to-r from-blue-900 to-indigo-900 bg-opacity-30 border border-blue-700 rounded-lg">
          <div className="flex items-center gap-3">
            <Globe className="w-8 h-8 text-blue-400" />
            <div>
              <h3 className="text-xl font-bold text-white">Website Analysis</h3>
              <a 
                href={data.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 text-sm break-all"
              >
                {data.url}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Metadata */}
      {data.metadata && (
        <ResultSection
          title="Website Metadata"
          expanded={expandedSections?.metadata || false}
          toggle={() => toggleSection('metadata')}
        >
          <div className="space-y-3">
            {data.metadata.title && (
              <InfoItem label="Title" value={data.metadata.title} />
            )}
            {data.metadata.description && (
              <InfoItem label="Description" value={data.metadata.description} />
            )}
            {data.metadata.keywords && (
              <InfoItem label="Keywords" value={data.metadata.keywords} />
            )}
            {data.metadata.author && (
              <InfoItem label="Author" value={data.metadata.author} />
            )}
            {data.metadata.ogTitle && (
              <InfoItem label="OG Title" value={data.metadata.ogTitle} />
            )}
            {data.metadata.ogDescription && (
              <InfoItem label="OG Description" value={data.metadata.ogDescription} />
            )}
            {data.metadata.ogImage && (
              <div className="p-3 bg-gray-900 rounded border border-gray-700">
                <div className="text-xs text-gray-400 mb-2 uppercase tracking-wide">OG Image</div>
                <img 
                  src={data.metadata.ogImage} 
                  alt="OG" 
                  className="max-w-full h-auto rounded border border-gray-700"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                <a 
                  href={data.metadata.ogImage} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs text-blue-400 hover:text-blue-300 mt-2 break-all block"
                >
                  {data.metadata.ogImage}
                </a>
              </div>
            )}
          </div>
        </ResultSection>
      )}

      {/* WHOIS Information */}
      {data.whois && (
        <ResultSection
          title="WHOIS Information"
          expanded={expandedSections?.whois || false}
          toggle={() => toggleSection('whois')}
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.whois.registrar && (
                <InfoItem label="Registrar" value={data.whois.registrar} />
              )}
              {data.whois.createdDate && (
                <InfoItem label="Created Date" value={data.whois.createdDate} />
              )}
              {data.whois.expiryDate && (
                <InfoItem label="Expiry Date" value={data.whois.expiryDate} />
              )}
              {data.whois.updatedDate && (
                <InfoItem label="Updated Date" value={data.whois.updatedDate} />
              )}
              {data.whois.registrantOrg && (
                <InfoItem label="Organization" value={data.whois.registrantOrg} />
              )}
              {data.whois.registrantCountry && (
                <InfoItem label="Country" value={data.whois.registrantCountry} />
              )}
            </div>
            
            {data.whois.nameServers && data.whois.nameServers.length > 0 && (
              <div className="mt-3">
                <p className="text-sm text-gray-400 mb-2">Name Servers:</p>
                <div className="flex flex-wrap gap-2">
                  {data.whois.nameServers.map((ns, i) => (
                    <span 
                      key={i} 
                      className="px-3 py-1 bg-blue-900 bg-opacity-30 text-blue-300 rounded text-sm font-mono border border-blue-700"
                    >
                      {ns}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </ResultSection>
      )}

      {/* Security Headers */}
      {data.security && (
        <ResultSection
          title="Security Headers"
          expanded={expandedSections?.security || false}
          toggle={() => toggleSection('security')}
        >
          <div className="space-y-2">
            {Object.entries(data.security).map(([key, value]) => {
              const displayName = key
                .replace(/([A-Z])/g, ' $1')
                .trim()
                .split(' ')
                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                .join(' ');
              
              return (
                <div 
                  key={key} 
                  className="flex items-center justify-between p-3 bg-gray-900 rounded border border-gray-700"
                >
                  <div className="flex items-center gap-2">
                    {value ? (
                      <CheckCircle className="w-4 h-4 text-green-400" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-400" />
                    )}
                    <span className="text-white">{displayName}</span>
                  </div>
                  <span 
                    className={`px-3 py-1 rounded text-xs font-semibold ${
                      value 
                        ? 'bg-green-600 text-white' 
                        : 'bg-red-600 text-white'
                    }`}
                  >
                    {value ? 'ENABLED' : 'DISABLED'}
                  </span>
                </div>
              );
            })}
          </div>
        </ResultSection>
      )}

      {/* Files Detection */}
      {(data.robotsTxt !== undefined || data.sitemapXml !== undefined) && (
        <ResultSection
          title="Important Files"
          expanded={expandedSections?.files || false}
          toggle={() => toggleSection('files')}
        >
          <div className="space-y-2">
            {data.robotsTxt !== undefined && (
              <div className="flex items-center justify-between p-3 bg-gray-900 rounded border border-gray-700">
                <div className="flex items-center gap-2">
                  {data.robotsTxt ? (
                    <CheckCircle className="w-4 h-4 text-green-400" />
                  ) : (
                    <XCircle className="w-4 h-4 text-red-400" />
                  )}
                  <span className="text-white">robots.txt</span>
                </div>
                <span 
                  className={`px-3 py-1 rounded text-xs font-semibold ${
                    data.robotsTxt 
                      ? 'bg-green-600 text-white' 
                      : 'bg-gray-600 text-white'
                  }`}
                >
                  {data.robotsTxt ? 'FOUND' : 'NOT FOUND'}
                </span>
              </div>
            )}
            {data.sitemapXml !== undefined && (
              <div className="flex items-center justify-between p-3 bg-gray-900 rounded border border-gray-700">
                <div className="flex items-center gap-2">
                  {data.sitemapXml ? (
                    <CheckCircle className="w-4 h-4 text-green-400" />
                  ) : (
                    <XCircle className="w-4 h-4 text-red-400" />
                  )}
                  <span className="text-white">sitemap.xml</span>
                </div>
                <span 
                  className={`px-3 py-1 rounded text-xs font-semibold ${
                    data.sitemapXml 
                      ? 'bg-green-600 text-white' 
                      : 'bg-gray-600 text-white'
                  }`}
                >
                  {data.sitemapXml ? 'FOUND' : 'NOT FOUND'}
                </span>
              </div>
            )}
          </div>
        </ResultSection>
      )}
    </div>
  );
};

export default WebsiteResults;