// FILE: src/components/cards/ReviewCard.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiStar, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { formatTimeAgo } from '../../utils/formatters';

const StarRating = ({ rating, size = 14 }) => (
  <div className="flex items-center gap-0.5">
    {Array.from({ length: 5 }, (_, i) => (
      <FiStar
        key={i}
        size={size}
        className={i < Math.round(rating) ? 'text-warning' : 'text-border'}
        style={i < Math.round(rating) ? { fill: 'currentColor' } : {}}
      />
    ))}
  </div>
);

const ReviewCard = ({ review, index = 0, showProfessionalResponse = true }) => {
  const [expanded, setExpanded] = useState(false);
  const categoryLabels = {
    communication: 'Communication',
    quality: 'Quality',
    timeliness: 'Timeliness',
    value: 'Value for Money',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="card-base"
      id={`review-card-${review.id}`}
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <img
          src={review.clientAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(review.clientName)}&background=2F80ED&color=fff&size=80`}
          alt={review.clientName}
          className="w-10 h-10 rounded-full"
        />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-text-base text-sm">{review.clientName}</h4>
            <span className="text-xs text-text-light">{formatTimeAgo(review.createdAt)}</span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <StarRating rating={review.rating} />
            <span className="text-sm font-semibold text-text-base">{review.rating.toFixed(1)}</span>
          </div>
        </div>
      </div>

      {/* Review Text */}
      <p className="text-sm text-text-muted mb-3 leading-relaxed">{review.text}</p>

      {/* Category Ratings */}
      {review.categoryRatings && (
        <div className="grid grid-cols-2 gap-2 mb-3">
          {Object.entries(review.categoryRatings).map(([key, val]) => (
            <div key={key} className="flex items-center justify-between text-xs">
              <span className="text-text-muted">{categoryLabels[key] || key}</span>
              <div className="flex items-center gap-1">
                <div className="w-16 h-1.5 bg-border rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full"
                    style={{ width: `${(val / 5) * 100}%` }}
                  />
                </div>
                <span className="text-text-base font-medium w-4 text-right">{val}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Photos */}
      {review.photos && review.photos.length > 0 && (
        <div className="flex gap-2 mb-3 overflow-x-auto">
          {review.photos.map((photo, idx) => (
            <img
              key={idx}
              src={photo}
              alt={`Review photo ${idx + 1}`}
              className="w-20 h-20 object-cover rounded-md flex-shrink-0"
            />
          ))}
        </div>
      )}

      {/* Professional Response */}
      {showProfessionalResponse && review.professionalResponse && (
        <div className="mt-3 pt-3 border-t border-border">
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1 text-xs text-primary font-medium mb-2"
          >
            Professional Response
            {expanded ? <FiChevronUp size={14} /> : <FiChevronDown size={14} />}
          </button>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="bg-surface rounded-md p-3"
            >
              <p className="text-sm text-text-muted">{review.professionalResponse}</p>
            </motion.div>
          )}
        </div>
      )}
    </motion.div>
  );
};

export { StarRating };
export default ReviewCard;
