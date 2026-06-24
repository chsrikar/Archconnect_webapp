// FILE: src/components/portfolio/PortfolioItem.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatters';

const PortfolioItem = ({ item, index = 0, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="break-inside-avoid group cursor-pointer rounded-lg overflow-hidden relative"
      onClick={onClick}
    >
      <img
        src={item.image || item.images?.[0]}
        alt={item.title}
        className="w-full object-cover transition-transform duration-500 group-hover:scale-110"
        style={{ minHeight: '180px' }}
      />
      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        <h4 className="text-white font-semibold text-base">{item.title}</h4>
        <div className="flex items-center justify-between mt-1">
          <span className="text-white/80 text-sm">
            {item.budget && formatCurrency(item.budget)}
            {item.timeline && ` • ${item.timeline}`}
          </span>
        </div>
        {item.professionalName && (
          <Link
            to={`/profile/${item.professionalId}`}
            onClick={(e) => e.stopPropagation()}
            className="text-secondary text-xs mt-1 hover:underline"
          >
            Designed by {item.professionalName}
          </Link>
        )}
      </div>
      {/* Style Badge */}
      {item.style && (
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-text-base text-xs font-medium px-2 py-1 rounded-full">
          {item.style}
        </div>
      )}
    </motion.div>
  );
};

export default PortfolioItem;
