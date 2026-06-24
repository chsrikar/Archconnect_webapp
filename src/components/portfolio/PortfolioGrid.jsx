// FILE: src/components/portfolio/PortfolioGrid.jsx
import React from 'react';
import PortfolioItem from './PortfolioItem';

const PortfolioGrid = ({ items = [], onItemClick }) => {
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
      {items.map((item, index) => (
        <PortfolioItem
          key={item.id}
          item={item}
          index={index}
          onClick={() => onItemClick?.(item, index)}
        />
      ))}
    </div>
  );
};

export default PortfolioGrid;
