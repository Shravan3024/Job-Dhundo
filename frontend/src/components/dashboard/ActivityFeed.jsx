import { motion } from 'framer-motion';
import {
  PaperAirplaneIcon,
  CalendarDaysIcon,
  SparklesIcon,
  DocumentTextIcon,
  TrophyIcon,
  PencilSquareIcon,
  ChartBarIcon,
  AcademicCapIcon,
  EyeIcon,
  ArrowTrendingUpIcon,
} from '@heroicons/react/24/outline';

const iconMap = {
  send: PaperAirplaneIcon,
  calendar: CalendarDaysIcon,
  sparkles: SparklesIcon,
  document: DocumentTextIcon,
  trophy: TrophyIcon,
  pencil: PencilSquareIcon,
  chart: ChartBarIcon,
  academic: AcademicCapIcon,
  eye: EyeIcon,
  'trending-up': ArrowTrendingUpIcon,
};

const typeColorMap = {
  application: 'bg-blue-500/20 text-blue-400',
  interview: 'bg-purple-500/20 text-purple-400',
  match: 'bg-accent/20 text-accent',
  resume: 'bg-emerald-500/20 text-emerald-400',
  offer: 'bg-amber-500/20 text-amber-400',
  cover_letter: 'bg-pink-500/20 text-pink-400',
  skill: 'bg-cyan-500/20 text-cyan-400',
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0 },
};

export default function ActivityFeed({ activities = [], limit = 8 }) {
  const displayActivities = activities.slice(0, limit);

  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
        <h3 className="font-semibold text-white">Recent Activity</h3>
        <button className="text-xs text-accent hover:text-accent-300 transition-colors">View All</button>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="divide-y divide-white/5"
      >
        {displayActivities.map((activity) => {
          const IconComp = iconMap[activity.icon] || SparklesIcon;
          const colors = typeColorMap[activity.type] || typeColorMap.application;

          return (
            <motion.div
              key={activity.id}
              variants={itemVariants}
              className="px-6 py-3.5 hover:bg-white/[0.03] transition-colors cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg flex-shrink-0 ${colors}`}>
                  <IconComp className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-secondary-200 leading-relaxed">{activity.message}</p>
                  <p className="text-xs text-secondary-500 mt-1">{activity.time}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
