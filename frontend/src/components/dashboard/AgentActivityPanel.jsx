import { motion } from 'framer-motion';

const defaultActivitySteps = [
  { id: 1, label: 'Resume Parsed', detail: 'Extracted 15 skills and 4 experiences', status: 'completed', timestamp: '10:42 AM' },
  { id: 2, label: 'Profile Matching', detail: 'Analyzing fit against 10,000+ jobs', status: 'completed', timestamp: '10:43 AM' },
  { id: 3, label: 'Job Discovery', detail: 'Found 47 high-match opportunities', status: 'in_progress', timestamp: 'Running...' },
  { id: 4, label: 'Cover Letter Generation', detail: 'Waiting for job selection', status: 'pending', timestamp: '' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const stepVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 200, damping: 20 } },
};

function SpinnerIcon() {
  return (
    <span className="material-symbols-outlined animate-spin text-[20px] text-primary">progress_activity</span>
  );
}

function AnimatedDots() {
  return (
    <span className="inline-flex gap-0.5 ml-1">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.3 }}
          className="w-1 h-1 rounded-full bg-primary inline-block"
        />
      ))}
    </span>
  );
}

function StatusIcon({ status }) {
  if (status === 'completed') {
    return (
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 15 }}
      >
        <span className="material-symbols-outlined text-[24px] text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
      </motion.div>
    );
  }

  if (status === 'in_progress') {
    return (
      <div className="relative">
        <SpinnerIcon />
        <motion.div
          className="absolute inset-0 rounded-full bg-primary/20"
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>
    );
  }

  return (
    <div className="w-6 h-6 rounded-full border-2 border-outline-variant bg-surface-container-highest flex items-center justify-center">
      <div className="w-2 h-2 rounded-full bg-outline-variant" />
    </div>
  );
}

export default function AgentActivityPanel({ steps = defaultActivitySteps, title = 'Agent Activity' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-surface-container-lowest border border-outline-variant rounded-2xl overflow-hidden shadow-sm"
    >
      {/* Header */}
      <div className="px-6 py-4 border-b border-outline-variant flex items-center gap-3 bg-surface-container">
        <div className="p-2 rounded-lg bg-primary-container text-on-primary-container">
          <span className="material-symbols-outlined text-[20px]">smart_toy</span>
        </div>
        <div>
          <h3 className="font-label-lg text-label-lg font-bold text-on-surface">{title}</h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">AI agents processing your request</p>
        </div>
        <div className="ml-auto">
          <motion.div
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center gap-1.5"
          >
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span className="font-label-sm text-label-sm text-primary font-bold">Live</span>
          </motion.div>
        </div>
      </div>

      {/* Steps */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="px-6 py-4"
      >
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;
          const isCompleted = step.status === 'completed';
          const isActive = step.status === 'in_progress';

          return (
            <motion.div
              key={step.id}
              variants={stepVariants}
              className="relative"
            >
              {/* Connector Line */}
              {!isLast && (
                <div className="absolute left-[11px] top-8 bottom-0 w-0.5">
                  <div
                    className={`w-full h-full ${
                      isCompleted
                        ? 'bg-gradient-to-b from-tertiary/50 to-tertiary/20'
                        : isActive
                        ? 'bg-gradient-to-b from-primary/50 to-outline-variant'
                        : 'bg-outline-variant/50'
                    }`}
                  />
                </div>
              )}

              {/* Step Content */}
              <div
                className={`flex items-start gap-4 py-3 px-2 rounded-xl transition-all duration-200 ${
                  isActive ? 'bg-primary/5' : ''
                }`}
              >
                {/* Status Icon */}
                <div className="flex-shrink-0 mt-0.5 relative z-10">
                  <StatusIcon status={step.status} />
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-label-md text-label-md ${
                        isCompleted
                          ? 'text-on-surface-variant'
                          : isActive
                          ? 'text-on-surface font-bold'
                          : 'text-on-surface-variant opacity-70'
                      }`}
                    >
                      {step.label}
                    </span>
                    {isActive && <AnimatedDots />}
                  </div>
                  <p className={`font-body-sm text-body-sm mt-0.5 ${
                    isActive ? 'text-primary' : 'text-on-surface-variant'
                  }`}>
                    {step.detail}
                  </p>
                </div>

                {/* Timestamp */}
                {step.timestamp && (
                  <span className="font-mono-label text-[10px] text-on-surface-variant flex-shrink-0 mt-0.5">
                    {step.timestamp}
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Footer */}
      <div className="px-6 py-3 border-t border-outline-variant bg-surface-container">
        <div className="flex items-center justify-between">
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {steps.filter((s) => s.status === 'completed').length} of {steps.length} steps complete
          </span>
          <div className="w-24 h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{
                width: `${(steps.filter((s) => s.status === 'completed').length / steps.length) * 100}%`,
              }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-tertiary to-primary rounded-full"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
