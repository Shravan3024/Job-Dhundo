import { motion } from 'framer-motion';
import ApplicationCard from './ApplicationCard';

const columns = [
  { id: 'saved', title: 'Saved', color: 'bg-surface-container-highest', headerBg: 'bg-surface-container border-outline-variant' },
  { id: 'applied', title: 'Applied', color: 'bg-primary-fixed', headerBg: 'bg-primary/5 border-primary/20' },
  { id: 'under_review', title: 'Under Review', color: 'bg-secondary-fixed', headerBg: 'bg-secondary/5 border-secondary/20' },
  { id: 'interview_scheduled', title: 'Interview', color: 'bg-tertiary-fixed', headerBg: 'bg-tertiary/5 border-tertiary/20' },
  { id: 'offer_received', title: 'Offer', color: 'bg-emerald-500', headerBg: 'bg-emerald-500/10 border-emerald-500/30' },
  { id: 'rejected', title: 'Rejected', color: 'bg-error-container', headerBg: 'bg-error/5 border-error/20' },
];

export default function KanbanBoard({ applications = [] }) {
  const getColumnApps = (status) => applications.filter((app) => app.status === status);

  return (
    <div className="flex gap-6 h-full min-w-max pb-4 custom-scrollbar">
      {columns.map((column, colIdx) => {
        const columnApps = getColumnApps(column.id);

        return (
          <motion.div
            key={column.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: colIdx * 0.08, duration: 0.4 }}
            className="w-80 flex flex-col h-full bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-sm overflow-hidden"
          >
            {/* Column Header */}
            <div className={`flex items-center justify-between px-4 py-3 border-b ${column.headerBg}`}>
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${column.color}`} />
                <h3 className="font-label-lg text-label-lg font-bold text-on-surface">{column.title}</h3>
              </div>
              <span className="font-mono-label text-mono-label text-on-surface-variant bg-surface-container-highest px-2 py-0.5 rounded-full">
                {columnApps.length}
              </span>
            </div>

            {/* Column Body */}
            <div className="flex-1 p-3 overflow-y-auto custom-scrollbar bg-surface flex flex-col gap-3">
              {columnApps.length > 0 ? (
                columnApps.map((app, idx) => (
                  <ApplicationCard key={app.id} application={app} index={idx} />
                ))
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center py-8 opacity-50">
                  <span className="material-symbols-outlined text-[32px] text-on-surface-variant mb-2">inbox</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Drop here</p>
                </div>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
