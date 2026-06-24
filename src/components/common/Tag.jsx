// FILE: src/components/common/Tag.jsx
import React from 'react';
import { FiX } from 'react-icons/fi';

const Tag = ({ children, onRemove, variant = 'default', className = '' }) => {
  const variantClasses = {
    default: 'bg-surface text-text-base border border-border',
    primary: 'bg-primary/10 text-primary',
    secondary: 'bg-secondary/10 text-secondary',
    accent: 'bg-accent/10 text-accent',
  };

  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${variantClasses[variant]} ${className}`}
    >
      {children}
      {onRemove && (
        <button
          onClick={onRemove}
          className="hover:opacity-70 transition-opacity"
          type="button"
        >
          <FiX size={14} />
        </button>
      )}
    </span>
  );
};

export default Tag;
