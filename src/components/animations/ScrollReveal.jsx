// FILE: src/components/animations/ScrollReveal.jsx
import React from 'react';
import { motion } from 'framer-motion';
import useIntersection from '../../hooks/useIntersection';

const ScrollReveal = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.5,
  className = '',
}) => {
  const { targetRef, hasIntersected } = useIntersection({ threshold: 0.1 });

  const directionMap = {
    up: { y: 30, x: 0 },
    down: { y: -30, x: 0 },
    left: { y: 0, x: 30 },
    right: { y: 0, x: -30 },
    none: { y: 0, x: 0 },
  };

  const offset = directionMap[direction] || directionMap.up;

  return (
    <motion.div
      ref={targetRef}
      initial={{ opacity: 0, ...offset }}
      animate={hasIntersected ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;
