// FILE: src/components/dashboard/ActivityFeed.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FiMessageSquare, FiCalendar, FiBriefcase, FiStar, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { formatTimeAgo } from '../../utils/formatters';

const iconMap = {
  message: { icon: FiMessageSquare, color: 'text-primary bg-primary/10' },
  booking: { icon: FiCalendar, color: 'text-secondary bg-secondary/10' },
  project: { icon: FiBriefcase, color: 'text-accent bg-accent/10' },
  review: { icon: FiStar, color: 'text-warning bg-warning/10' },
  success: { icon: FiCheckCircle, color: 'text-success bg-success/10' },
  alert: { icon: FiAlertCircle, color: 'text-error bg-error/10' },
};

const ActivityFeed = ({ activities = [], title = 'Recent Activity' }) => {
  return (
    <div className="card-base">
      <h3 className="text-lg font-semibold text-text-base mb-4">{title}</h3>
      <div className="space-y-0">
        {activities.map((activity, index) => {
          const { icon: IconComp, color } = iconMap[activity.type] || iconMap.project;
          return (
            <motion.div
              key={activity.id || index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-start gap-3 py-3 border-b border-border last:border-0"
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${color}`}>
                <IconComp size={14} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-text-base">{activity.text}</p>
                <p className="text-xs text-text-light mt-0.5">{formatTimeAgo(activity.timestamp)}</p>
              </div>
            </motion.div>
          );
        })}
        {activities.length === 0 && (
          <p className="text-sm text-text-muted py-4 text-center">No recent activity</p>
        )}
      </div>
    </div>
  );
};

export default ActivityFeed;
