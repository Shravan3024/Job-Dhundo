import { motion } from 'framer-motion';

export default function StatCard({
  icon,
  title,
  value,
  trend,
  trendUp = true,
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-all flex flex-col"
    >
      <div className="flex items-start justify-between mb-2">
        <p className="text-on-surface-variant font-body-sm text-body-sm">{title}</p>
        <div className="p-2 rounded-lg bg-surface-container-highest text-on-surface">
          <span className="material-symbols-outlined text-[20px]">{icon}</span>
        </div>
      </div>
      <div className="flex-1 flex flex-col justify-end">
        <motion.p
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: delay + 0.2 }}
          className="font-display-md text-display-md text-on-surface mb-2"
        >
          {value}
        </motion.p>
        {trend && (
          <div className="flex items-center gap-1.5">
            <span className={`material-symbols-outlined text-[16px] ${trendUp ? 'text-primary' : 'text-error'}`}>
              {trendUp ? 'trending_up' : 'trending_down'}
            </span>
            <span className={`font-label-md text-label-md ${trendUp ? 'text-primary' : 'text-error'}`}>
              {trend}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
