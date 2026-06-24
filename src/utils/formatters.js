// FILE: src/utils/formatters.js
import { formatDistanceToNow, format, isToday, isYesterday, differenceInDays } from 'date-fns';

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatNumber = (num) => {
  return new Intl.NumberFormat('en-IN').format(num);
};

export const formatCompactNumber = (num) => {
  if (num >= 10000000) {
    return `${(num / 10000000).toFixed(1)}Cr`;
  }
  if (num >= 100000) {
    return `${(num / 100000).toFixed(1)}L`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
};

export const formatTimeAgo = (date) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return formatDistanceToNow(dateObj, { addSuffix: true });
};

export const formatDate = (date, formatStr = 'PPP') => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return format(dateObj, formatStr);
};

export const formatChatDate = (date) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  if (isToday(dateObj)) {
    return format(dateObj, 'p');
  }
  if (isYesterday(dateObj)) {
    return 'Yesterday';
  }
  if (differenceInDays(new Date(), dateObj) < 7) {
    return format(dateObj, 'EEEE');
  }
  return format(dateObj, 'MMM d');
};

export const formatRating = (rating) => {
  return rating.toFixed(1);
};

export const formatArea = (sqft) => {
  return `${formatNumber(sqft)} sqft`;
};

export const formatPhoneNumber = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
  }
  return phone;
};

export const truncateText = (text, maxLength = 100) => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
};

export const slugify = (text) => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
};

export const getInitials = (name) => {
  if (!name) return 'U';
  const parts = name.split(' ');
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

export const formatResponseTime = (hours) => {
  if (hours < 1) {
    return `~${Math.round(hours * 60)} mins`;
  }
  if (hours < 24) {
    return `~${Math.round(hours)} hrs`;
  }
  return `~${Math.round(hours / 24)} days`;
};
