import { motion } from 'framer-motion';
import Badge from '../common/Badge';
import MatchBadge from '../jobs/MatchBadge';
import { getStatusLabel } from '../../utils/helpers';

const statusColorDot = {
  saved: 'gray',
  applied: 'blue',
  under_review: 'yellow',
  interview_scheduled: 'purple',
  offer_received: 'green',
  rejected: 'red',
};

export default function ApplicationCard({ application, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="bg-surface-container hover:bg-surface-container-high p-4 rounded-xl border border-outline-variant shadow-sm transition-all group cursor-pointer"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center text-on-primary font-bold text-sm flex-shrink-0 shadow-sm"
            style={{ backgroundColor: application.companyColor || 'var(--color-primary)' }}
          >
            {application.company[0]}
          </div>
          <div className="min-w-0">
            <h4 className="font-label-lg text-label-lg text-on-surface truncate">{application.role}</h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">{application.company}</p>
          </div>
        </div>
        <button className="opacity-0 group-hover:opacity-100 p-1 rounded-lg hover:bg-surface-container-highest transition-all text-on-surface-variant">
          <span className="material-symbols-outlined text-[20px]">more_horiz</span>
        </button>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MatchBadge score={application.matchScore} size="sm" />
        </div>
        <Badge color={statusColorDot[application.status] || 'gray'} size="sm" dot>
          {getStatusLabel(application.status)}
        </Badge>
      </div>

      {application.interviewDate && (
        <div className="mt-3 flex items-center gap-1.5 font-label-md text-label-md text-primary bg-primary-container/30 rounded-lg px-2 py-1.5 border border-primary/20">
          <span className="material-symbols-outlined text-[16px]">calendar_month</span>
          Interview: {application.interviewDate}
        </div>
      )}

      {application.offerAmount && (
        <div className="mt-3 flex items-center gap-1.5 font-label-md text-label-md text-tertiary bg-tertiary-container/30 rounded-lg px-2 py-1.5 border border-tertiary/20">
          <span className="material-symbols-outlined text-[16px]">payments</span>
          Offer: {application.offerAmount}
        </div>
      )}

      <div className="mt-4 flex items-center justify-between font-mono-label text-mono-label text-on-surface-variant border-t border-outline-variant pt-2">
        <span>{application.appliedDate ? `Applied: ${application.appliedDate}` : 'Not applied'}</span>
        <span>{application.lastUpdate}</span>
      </div>
    </motion.div>
  );
}
