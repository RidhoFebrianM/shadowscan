import React, { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';

const SearchForm = ({ activeTab, onScan, loading }) => {
  const [inputValue, setInputValue] = useState('');

  const placeholders = {
    domain: 'Enter domain (e.g., example.com)',
    email: 'Enter email address (e.g., user@example.com)',
    username: 'Enter username (e.g., johndoe)',
    ip: 'Enter IP address (e.g., 8.8.8.8)',
    website: 'Enter website URL (e.g., https://example.com)',
    social: 'Enter username or profile handle'
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onScan(inputValue.trim());
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 mb-6 shadow-xl">
      <form onSubmit={handleSubmit} className="flex gap-3">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={placeholders[activeTab]}
          className="flex-1 px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500 text-white placeholder-gray-500"
          required
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-semibold"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Scanning...
            </>
          ) : (
            <>
              <Search className="w-5 h-5" />
              Scan
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default SearchForm;