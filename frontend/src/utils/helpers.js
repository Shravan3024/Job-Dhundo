// Utility helpers for Job Dhundo

export const classNames = (...classes) => {
  return classes.filter(Boolean).join(' ');
};

export const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatCurrency = (amount) => {
  if (typeof amount === 'string') return amount;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const getMatchScoreColor = (score) => {
  if (score >= 80) return 'text-emerald-400';
  if (score >= 60) return 'text-amber-400';
  return 'text-red-400';
};

export const getMatchScoreBg = (score) => {
  if (score >= 80) return 'bg-emerald-500/20 border-emerald-500/30';
  if (score >= 60) return 'bg-amber-500/20 border-amber-500/30';
  return 'bg-red-500/20 border-red-500/30';
};

export const getStatusColor = (status) => {
  const colors = {
    saved: 'bg-secondary-600 text-secondary-200',
    applied: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
    under_review: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
    interview_scheduled: 'bg-purple-500/20 text-purple-400 border border-purple-500/30',
    offer_received: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
    rejected: 'bg-red-500/20 text-red-400 border border-red-500/30',
  };
  return colors[status] || colors.saved;
};

export const getStatusLabel = (status) => {
  const labels = {
    saved: 'Saved',
    applied: 'Applied',
    under_review: 'Under Review',
    interview_scheduled: 'Interview',
    offer_received: 'Offer',
    rejected: 'Rejected',
  };
  return labels[status] || status;
};

export const truncateText = (text, maxLength = 100) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const getInitials = (name) => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

export const getImportanceColor = (importance) => {
  const colors = {
    critical: 'text-red-400 bg-red-500/20',
    high: 'text-amber-400 bg-amber-500/20',
    medium: 'text-blue-400 bg-blue-500/20',
    low: 'text-secondary-400 bg-secondary-500/20',
  };
  return colors[importance] || colors.medium;
};
