import { motion } from 'framer-motion';
import { CheckCircleIcon, ExclamationTriangleIcon, LightBulbIcon, StarIcon } from '@heroicons/react/24/outline';

export default function FeedbackCard({
  score = 82,
  strengths = [
    'Clear and structured communication',
    'Good use of technical terminology',
    'Provided concrete examples from experience',
  ],
  improvements = [
    'Could elaborate more on system design decisions',
    'Consider discussing trade-offs in your solutions',
    'Practice time management for longer answers',
  ],
  tips = [
    'Use the STAR method for behavioral questions',
    'Prepare 3-5 specific project examples',
    'Practice whiteboard coding out loud',
  ],
}) {
  const getScoreColor = (s) => {
    if (s >= 80) return 'text-emerald-400';
    if (s >= 60) return 'text-amber-400';
    return 'text-red-400';
  };

  const getScoreLabel = (s) => {
    if (s >= 90) return 'Excellent';
    if (s >= 80) return 'Great';
    if (s >= 70) return 'Good';
    if (s >= 60) return 'Average';
    return 'Needs Improvement';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Score Card */}
      <div className="glass-card rounded-2xl p-6 text-center">
        <h3 className="text-lg font-semibold text-white mb-4">Interview Score</h3>
        <div className="relative w-32 h-32 mx-auto mb-4">
          <svg className="w-32 h-32 -rotate-90" viewBox="0 0 128 128">
            <circle cx="64" cy="64" r="56" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
            <circle
              cx="64"
              cy="64"
              r="56"
              fill="none"
              stroke={score >= 80 ? '#10B981' : score >= 60 ? '#F59E0B' : '#EF4444'}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${(score / 100) * 352} 352`}
              style={{ transition: 'stroke-dasharray 1.5s ease-out' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-3xl font-bold ${getScoreColor(score)}`}>{score}</span>
            <span className="text-xs text-secondary-400">/100</span>
          </div>
        </div>
        <p className={`text-lg font-semibold ${getScoreColor(score)}`}>{getScoreLabel(score)}</p>
      </div>

      {/* Strengths */}
      <div className="glass-card rounded-2xl p-6">
        <h4 className="flex items-center gap-2 text-emerald-400 font-semibold mb-4">
          <CheckCircleIcon className="w-5 h-5" />
          Strengths
        </h4>
        <ul className="space-y-3">
          {strengths.map((s, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-2 text-sm text-secondary-300"
            >
              <StarIcon className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
              {s}
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Improvements */}
      <div className="glass-card rounded-2xl p-6">
        <h4 className="flex items-center gap-2 text-amber-400 font-semibold mb-4">
          <ExclamationTriangleIcon className="w-5 h-5" />
          Areas for Improvement
        </h4>
        <ul className="space-y-3">
          {improvements.map((imp, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 + 0.3 }}
              className="flex items-start gap-2 text-sm text-secondary-300"
            >
              <span className="text-amber-400 mt-0.5 flex-shrink-0">▸</span>
              {imp}
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Tips */}
      <div className="glass-card rounded-2xl p-6">
        <h4 className="flex items-center gap-2 text-accent font-semibold mb-4">
          <LightBulbIcon className="w-5 h-5" />
          Pro Tips
        </h4>
        <ul className="space-y-3">
          {tips.map((tip, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 + 0.6 }}
              className="flex items-start gap-2 text-sm text-secondary-300"
            >
              <LightBulbIcon className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
              {tip}
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
