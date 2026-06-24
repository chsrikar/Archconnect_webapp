// FILE: src/components/common/Divider.jsx
import React from 'react';

const Divider = ({ text, className = '' }) => {
  if (text) {
    return (
      <div className={`relative ${className}`}>
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white text-text-muted">{text}</span>
        </div>
      </div>
    );
  }

  return <hr className={`border-t border-border ${className}`} />;
};

export default Divider;
