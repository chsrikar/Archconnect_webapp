// FILE: src/components/chat/TypingIndicator.jsx
import React from 'react';
import { motion } from 'framer-motion';

const TypingIndicator = ({ name }) => {
  return (
    <div className="flex items-center gap-2 mb-3">
      <div className="bg-surface rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-2 h-2 bg-text-light rounded-full"
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              delay: i * 0.15,
            }}
          />
        ))}
      </div>
      {name && (
        <span className="text-xs text-text-light">{name} is typing...</span>
      )}
    </div>
  );
};

export default TypingIndicator;
