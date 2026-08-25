import React, { useState } from 'react';
import { Download, Search } from 'lucide-react';

// Components
import Header from './components/Header';
import TabNavigation from './components/TabNavigation';
import SearchForm from './components/SearchForm';

// Results Components
import DomainResults from './components/results/DomainResults';
import EmailResults from './components/results/EmailResults';
import UsernameResults from './components/results/UsernameResults';
import IPResults from './components/results/IPResults';
import WebsiteResults from './components/results/WebsiteResults';
import SocialResults from './components/results/SocialResults';

// Services
import { scanDomain, scanEmail, scanUsername, scanIP, scanWebsite, scanSocial } from './services/api';

// Utils
import { exportToJSON } from './utils/export';

function App() {
  const [activeTab, setActiveTab] = useState('domain');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [expandedSections, setExpandedSections] = useState({});

  // Toggle section expansion
  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Handle tab change
  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setResults(null);
    setError(null);
    setExpandedSections({});
  };

  // Handle scan
  const handleScan = async (input) => {
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      let data;

      switch (activeTab) {
        case 'domain':
          data = await scanDomain(input);
          break;
        case 'email':
          data = await scanEmail(input);
          break;
        case 'username':
          data = await scanUsername(input);
          break;
        case 'ip':
          data = await scanIP(input);
          break;
        case 'website':
          data = await scanWebsite(input);
          break;
        case 'social':
          data = await scanSocial(input);
          break;
        default:
          throw new Error('Invalid scan type');
      }

      setResults(data);
      
      // Auto-expand first section
      if (data) {
        const firstSection = Object.keys(data)[0];
        if (firstSection) {
          setExpandedSections({ [firstSection]: true });
        }
      }
    } catch (err) {
      console.error('Scan error:', err);
      setError(err.response?.data?.error || err.message || 'An error occurred during scanning');
    } finally {
      setLoading(false);
    }
  };

  // Handle export
  const handleExport = () => {
    if (results) {
      const filename = `shadowscan_${activeTab}_${Date.now()}`;
      exportToJSON(results, filename);
    }
  };

  // Render results based on active tab
  const renderResults = () => {
    if (!results) return null;

    const commonProps = {
      data: results,
      expandedSections,
      toggleSection
    };

    switch (activeTab) {
      case 'domain':
        return <DomainResults {...commonProps} />;
      case 'email':
        return <EmailResults {...commonProps} />;
      case 'username':
        return <UsernameResults {...commonProps} />;
      case 'ip':
        return <IPResults {...commonProps} />;
      case 'website':
        return <WebsiteResults {...commonProps} />;
      case 'social':
        return <SocialResults {...commonProps} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white">
      <div className="max-w-6xl mx-auto p-4 pb-12">
        {/* Header */}
        <Header />

        {/* Tab Navigation */}
        <TabNavigation 
          activeTab={activeTab} 
          setActiveTab={setActiveTab}
          onTabChange={handleTabChange}
        />

        {/* Search Form */}
        <SearchForm 
          activeTab={activeTab}
          onScan={handleScan}
          loading={loading}
        />

        {/* Error Display */}
        {error && (
          <div className="bg-red-900 bg-opacity-30 border border-red-700 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 bg-red-600 rounded-full flex items-center justify-center text-white font-bold">
                !
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-red-300 mb-1">Scan Error</h3>
                <p className="text-red-200 text-sm">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Results Container */}
        {results && (
          <div className="bg-gray-800 rounded-lg p-6 shadow-xl">
            {renderResults()}

            {/* Export Button */}
            <div className="mt-6 pt-6 border-t border-gray-700">
              <button
                onClick={handleExport}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all font-semibold"
              >
                <Download className="w-5 h-5" />
                Export Results (JSON)
              </button>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!results && !loading && !error && (
          <div className="text-center py-16 text-gray-400">
            <Search className="w-16 h-16 mx-auto mb-4 opacity-30" />
            <h3 className="text-xl font-semibold mb-2">Ready to Scan</h3>
            <p className="text-sm">Select a scan type and enter your target to begin</p>
            <p className="text-xs mt-2 text-gray-500">All data collected is from public sources only</p>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p>ShadowScan v1.0.0 | Legal OSINT Platform</p>
          <p className="mt-1">Open Source Intelligence • Public Data Only</p>
        </footer>
      </div>
    </div>
  );
}

export default App;