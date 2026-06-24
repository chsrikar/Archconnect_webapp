// FILE: src/components/cards/ProjectCard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiCalendar, FiMaximize, FiClock, FiUser } from 'react-icons/fi';
import { formatCurrency, formatTimeAgo } from '../../utils/formatters';

const ProjectCard = ({ project, index = 0, onApply, showApply = false, isApplied = false }) => {
  const statusColors = {
    active: 'bg-success/10 text-success',
    in_progress: 'bg-primary/10 text-primary',
    completed: 'bg-text-muted/10 text-text-muted',
    draft: 'bg-warning/10 text-warning',
    cancelled: 'bg-error/10 text-error',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="card-hover flex flex-col"
      id={`project-card-${project.id}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-text-base mb-1">{project.title}</h3>
          <span className={`badge text-xs ${statusColors[project.status] || statusColors.active}`}>
            {project.status?.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())}
          </span>
        </div>
        <span className="text-xs text-text-light whitespace-nowrap ml-2">
          {formatTimeAgo(project.postedAt)}
        </span>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
        <div className="flex items-center text-text-muted">
          <FiMapPin className="mr-2 flex-shrink-0" size={14} />
          {project.city}
        </div>
        <div className="flex items-center text-text-muted">
          <FiMaximize className="mr-2 flex-shrink-0" size={14} />
          {project.area?.toLocaleString('en-IN')} sqft
        </div>
        <div className="flex items-center text-text-muted">
          <FiCalendar className="mr-2 flex-shrink-0" size={14} />
          {project.timeline}
        </div>
        <div className="flex items-center text-text-muted">
          <FiClock className="mr-2 flex-shrink-0" size={14} />
          {project.type}
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-text-muted mb-4 line-clamp-2">
        {project.description}
      </p>

      {/* Style Tag */}
      {project.style && (
        <div className="mb-4">
          <span className="badge badge-primary text-xs">{project.style}</span>
        </div>
      )}

      {/* Footer */}
      <div className="mt-auto pt-3 border-t border-border flex items-center justify-between">
        <div>
          <p className="text-xs text-text-muted">Budget</p>
          <p className="text-base font-semibold text-primary">
            {formatCurrency(project.budget)}
          </p>
        </div>
        {project.applicants && (
          <div className="flex items-center text-xs text-text-muted">
            <FiUser className="mr-1" size={12} />
            {project.applicants.length} applicants
          </div>
        )}
      </div>

      {/* Apply Button */}
      {showApply && (
        <button
          onClick={() => onApply?.(project.id)}
          disabled={isApplied}
          className={`mt-4 w-full py-2.5 rounded-md font-semibold text-sm transition-all ${
            isApplied
              ? 'bg-success/10 text-success cursor-default'
              : 'btn-primary'
          }`}
        >
          {isApplied ? '✓ Applied' : 'Apply Now'}
        </button>
      )}
    </motion.div>
  );
};

export default ProjectCard;
