import React from 'react';

const InfoItem = ({ label, value }) => {
  return (
    <div className="p-3 bg-gray-900 rounded border border-gray-700">
      <div className="text-xs text-gray-400 mb-1 uppercase tracking-wide">{label}</div>
      <div className="font-semibold text-white break-words">{value || 'N/A'}</div>
    </div>
  );
};

export default InfoItem;