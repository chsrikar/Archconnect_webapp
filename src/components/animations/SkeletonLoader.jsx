// FILE: src/components/animations/SkeletonLoader.jsx
import React from 'react';
import { motion } from 'framer-motion';

const SkeletonLoader = ({ variant = 'text', width, height, className = '' }) => {
  const variants = {
    text: 'h-4 rounded',
    title: 'h-8 rounded',
    circle: 'rounded-full',
    rect: 'rounded-lg',
    card: 'h-64 rounded-lg',
  };

  const style = {
    width: width || '100%',
    height: height || undefined,
  };

  return (
    <motion.div
      className={`bg-border ${variants[variant]} ${className}`}
      style={style}
      animate={{
        opacity: [0.5, 1, 0.5],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
};

export const SkeletonCard = () => (
  <div className="card-base space-y-4">
    <SkeletonLoader variant="rect" height="200px" />
    <SkeletonLoader variant="title" width="70%" />
    <SkeletonLoader variant="text" width="100%" />
    <SkeletonLoader variant="text" width="90%" />
  </div>
);

export const SkeletonProfileCard = () => (
  <div className="card-base space-y-4">
    <div className="flex items-center gap-4">
      <SkeletonLoader variant="circle" width="64px" height="64px" />
      <div className="flex-1 space-y-2">
        <SkeletonLoader variant="text" width="60%" />
        <SkeletonLoader variant="text" width="40%" />
      </div>
    </div>
    <SkeletonLoader variant="text" width="100%" />
    <SkeletonLoader variant="text" width="80%" />
  </div>
);

export default SkeletonLoader;
