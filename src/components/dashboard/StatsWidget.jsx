// FILE: src/components/dashboard/StatsWidget.jsx
import React from 'react';
import { motion } from 'framer-motion';

const StatsWidget = ({ icon: Icon, label, value, trend, trendLabel, color = 'primary', index = 0 }) => {
  const colorMap = {
    primary: { bg: 'bg-primary/10', text: 'text-primary' },
    secondary: { bg: 'bg-secondary/10', text: 'text-secondary' },
    accent: { bg: 'bg-accent/10', text: 'text-accent' },
    warning: { bg: 'bg-warning/10', text: 'text-warning' },
    success: { bg: 'bg-success/10', text: 'text-success' },
    error: { bg: 'bg-error/10', text: 'text-error' },
  };
  const colors = colorMap[color] || colorMap.primary;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="card-base flex items-center gap-4"
    >
      <div className={`w-12 h-12 rounded-lg ${colors.bg} flex items-center justify-center flex-shrink-0`}>
        <Icon className={colors.text} size={24} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-text-muted truncate">{label}</p>
        <p className="text-2xl font-display font-bold text-text-base">{value}</p>
        {(trend !== undefined || trendLabel) && (
          <p className={`text-xs mt-0.5 ${
            trend > 0 ? 'text-success' : trend < 0 ? 'text-error' : 'text-text-muted'
          }`}>
            {trend > 0 ? '↑' : trend < 0 ? '↓' : ''} {trendLabel || `${Math.abs(trend)}%`}
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default StatsWidget;
