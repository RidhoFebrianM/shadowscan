import React from 'react';
import { Globe, Mail, User, MapPin, FileText, Eye } from 'lucide-react';

const TabNavigation = ({ activeTab, setActiveTab, onTabChange }) => {
  const tabs = [
    { id: 'domain', label: 'Domain Intel', icon: Globe },
    { id: 'email', label: 'Email Breach', icon: Mail },
    { id: 'username', label: 'Username OSINT', icon: User },
    { id: 'ip', label: 'IP Geolocation', icon: MapPin },
    { id: 'website', label: 'Website Meta', icon: FileText },
    { id: 'social', label: 'Social Footprint', icon: Eye }
  ];

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    if (onTabChange) {
      onTabChange(tabId);
    }
  };

  return (
    <div className="grid grid-cols-3 md:grid-cols-6 gap-2 mb-6">
      {tabs.map(tab => {
        const Icon = tab.icon;
        return (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={`flex flex-col items-center gap-2 p-4 rounded-lg transition-all ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg scale-105'
                : 'bg-gray-800 hover:bg-gray-700'
            }`}
          >
            <Icon className="w-6 h-6" />
            <span className="text-xs text-center">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default TabNavigation;