// FILE: src/components/cards/ProfessionalCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiStar, FiMapPin, FiBriefcase, FiCheck, FiHeart, FiArrowRight } from 'react-icons/fi';
import { formatCurrency } from '../../utils/formatters';

const ProfessionalCard = ({ professional, index = 0, onSave, isSaved = false, compact = false }) => {
  const handleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onSave) onSave(professional.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <Link
        to={`/profile/${professional.id}`}
        className="card-hover h-full flex flex-col group relative overflow-hidden"
        id={`professional-card-${professional.id}`}
      >
        {/* Save Button */}
        <button
          onClick={handleSave}
          className="absolute top-4 right-4 z-10 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-card hover:bg-white transition-all"
          aria-label={isSaved ? 'Remove from saved' : 'Save professional'}
        >
          <FiHeart
            size={16}
            className={isSaved ? 'fill-current text-error' : 'text-text-muted'}
          />
        </button>

        {/* Avatar */}
        <div className="relative mb-4 overflow-hidden rounded-lg">
          <img
            src={professional.avatar}
            alt={professional.name}
            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {professional.isVerified && (
            <div className="absolute top-3 left-3 bg-primary text-white rounded-full px-2 py-1 flex items-center gap-1 text-xs font-semibold">
              <FiCheck size={12} />
              Verified
            </div>
          )}
          {/* Quick Contact Overlay */}
          <div className="absolute inset-0 bg-primary/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-white font-semibold flex items-center gap-2">
              View Profile <FiArrowRight />
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 flex flex-col">
          <h3 className="text-lg font-semibold text-text-base mb-1 group-hover:text-primary transition-colors">
            {professional.name}
          </h3>
          <p className="text-sm text-text-muted capitalize mb-2">
            {professional.type === 'firm' ? 'Design Firm' : professional.type}
          </p>

          <div className="flex items-center gap-4 text-sm text-text-muted mb-3">
            <span className="flex items-center">
              <FiMapPin className="mr-1 flex-shrink-0" size={14} />
              {professional.city}
            </span>
            <span className="flex items-center">
              <FiBriefcase className="mr-1 flex-shrink-0" size={14} />
              {professional.yearsExperience} yrs
            </span>
          </div>

          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center">
              <FiStar className="text-warning mr-1" size={14} style={{ fill: 'currentColor' }} />
              <span className="font-semibold text-text-base text-sm">
                {professional.rating}
              </span>
            </div>
            <span className="text-xs text-text-muted">
              ({professional.reviewCount} reviews)
            </span>
            <span className="text-xs text-text-muted ml-auto">
              {professional.projectsCompleted} projects
            </span>
          </div>

          {/* Tags */}
          {!compact && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {professional.specializations.slice(0, 2).map((spec) => (
                <span key={spec} className="badge badge-primary text-xs">
                  {spec}
                </span>
              ))}
              {professional.specializations.length > 2 && (
                <span className="badge bg-surface text-text-muted text-xs">
                  +{professional.specializations.length - 2}
                </span>
              )}
            </div>
          )}

          {/* Starting Rate */}
          <div className="mt-auto pt-3 border-t border-border flex items-center justify-between">
            <div>
              <p className="text-xs text-text-muted">Starting from</p>
              <p className="text-base font-semibold text-primary">
                {formatCurrency(professional.startingRate)}
                <span className="text-xs text-text-muted font-normal">
                  /{professional.rateType === 'sqft' ? 'sqft' : 'project'}
                </span>
              </p>
            </div>
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${
              professional.availability === 'Available Now'
                ? 'bg-success/10 text-success'
                : professional.availability === 'In 2 weeks'
                ? 'bg-warning/10 text-warning'
                : 'bg-error/10 text-error'
            }`}>
              {professional.availability}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProfessionalCard;
