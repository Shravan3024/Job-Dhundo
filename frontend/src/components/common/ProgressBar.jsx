import { motion } from 'framer-motion';

export default function ProgressBar({
  value = 0,
  max = 100,
  label = '',
  showValue = true,
  size = 'md',
  color = 'primary',
  animated = true,
  className = '',
}) {
  const percentage = Math.min((value / max) * 100, 100);

  const sizeClasses = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  };

  const colorClasses = {
    primary: 'from-primary to-primary-400',
    accent: 'from-accent to-accent-300',
    green: 'from-emerald-500 to-emerald-400',
    amber: 'from-amber-500 to-amber-400',
    red: 'from-red-500 to-red-400',
    gradient: 'from-primary via-accent to-emerald-400',
  };

  return (
    <div className={className}>
      {(label || showValue) && (
        <div className="flex items-center justify-between mb-2">
          {label && <span className="text-sm text-secondary-300">{label}</span>}
          {showValue && (
            <span className="text-sm font-medium text-secondary-200">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}
      <div className={`w-full bg-white/5 rounded-full overflow-hidden ${sizeClasses[size]}`}>
        <motion.div
          initial={animated ? { width: 0 } : { width: `${percentage}%` }}
          animate={{ width: `${percentage}%` }}
          transition={animated ? { duration: 1, ease: 'easeOut', delay: 0.2 } : {}}
          className={`h-full rounded-full bg-gradient-to-r ${colorClasses[color]} relative overflow-hidden`}
        >
          {size === 'lg' && (
            <div className="absolute inset-0 animate-shimmer" />
          )}
        </motion.div>
      </div>
    </div>
  );
}
