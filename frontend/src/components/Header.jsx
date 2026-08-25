import React from 'react';
import { Shield } from 'lucide-react';

const Header = () => {
  return (
    <div className="text-center mb-8 pt-8">
      <div className="flex items-center justify-center gap-3 mb-2">
        <Shield className="w-10 h-10 text-purple-400" />
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          ShadowScan
        </h1>
      </div>
      <p className="text-gray-400">Open Source Intelligence Platform • Legal OSINT Operations</p>
      <p className="text-gray-500 text-sm mt-2">Collecting publicly accessible information only</p>
    </div>
  );
};

export default Header;