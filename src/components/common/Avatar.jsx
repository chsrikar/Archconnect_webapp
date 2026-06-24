// FILE: src/components/common/Avatar.jsx
import React from 'react';
import { getInitials } from '../../utils/formatters';

const Avatar = ({ src, alt, name, size = 'md', className = '' }) => {
  const [imageError, setImageError] = React.useState(false);

  const sizeClasses = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-xl',
    '2xl': 'w-20 h-20 text-2xl',
  };

  const displayName = alt || name || 'User';
  const initials = getInitials(displayName);

  return (
    <div
      className={`relative flex items-center justify-center rounded-full overflow-hidden bg-primary/10 text-primary font-semibold ${sizeClasses[size]} ${className}`}
    >
      {src && !imageError ? (
        <img
          src={src}
          alt={displayName}
          className="w-full h-full object-cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
};

export default Avatar;
