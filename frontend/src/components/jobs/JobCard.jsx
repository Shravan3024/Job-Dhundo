import { motion } from 'framer-motion';
import { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../utils/api';
import MatchBadge from './MatchBadge';
import Badge from '../common/Badge';
import Button from '../common/Button';

export default function JobCard({ job, index = 0 }) {
  const [saved, setSaved] = useState(job.saved || false);
  const [applying, setApplying] = useState(false);

  const handleApply = async () => {
    setApplying(true);
    try {
      const res = await api.post('/applications', { 
        jobId: job._id || job.id, 
        matchScore: job.matchScore 
      });
      if (res.data.success) {
        toast.success('Successfully applied for ' + job.title);
      }
    } catch (err) {
      if (err.response?.data?.message) {
        toast.error(err.response.data.message);
      } else {
        toast.error('Failed to apply. Please try again.');
      }
    } finally {
      setApplying(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant transition-all duration-300 hover:bg-surface-container hover:-translate-y-1 hover:shadow-md group"
    >
      <div className="flex items-start gap-4">
        {/* Company Logo */}
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-on-primary font-bold text-lg flex-shrink-0 shadow-sm"
          style={{ backgroundColor: job.companyColor || 'var(--color-primary)' }}
        >
          {job.company[0]}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-primary transition-colors">
                {job.title}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">{job.company}</p>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <MatchBadge score={job.matchScore} size="sm" />
              <button
                onClick={() => setSaved(!saved)}
                className="p-1.5 rounded-lg hover:bg-surface-container-highest transition-colors"
              >
                <span className={`material-symbols-outlined text-[24px] transition-colors ${saved ? 'text-primary' : 'text-on-surface-variant hover:text-primary'}`} style={{ fontVariationSettings: saved ? "'FILL' 1" : "'FILL' 0" }}>
                  bookmark
                </span>
              </button>
            </div>
          </div>

          {/* Details Row */}
          <div className="flex flex-wrap items-center gap-3 mt-3 font-label-md text-label-md text-on-surface-variant">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">location_on</span>
              {job.location}
            </span>
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">work</span>
              {job.type}
            </span>
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">payments</span>
              {typeof job.salary === 'object' && job.salary !== null
                ? `${job.salary.min ? job.salary.min.toLocaleString() : ''} - ${job.salary.max ? job.salary.max.toLocaleString() : ''} ${job.salary.currency || ''}`
                : job.salary}
            </span>
            {job.remote && (
              <Badge color={job.remote === 'Remote' ? 'green' : 'blue'} size="sm">
                {job.remote}
              </Badge>
            )}
          </div>

          {/* Skills */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {(job.skills || []).slice(0, 5).map((skill) => (
              <span
                key={skill}
                className="px-2 py-0.5 font-mono-label text-[10px] bg-primary-container text-on-primary-container rounded"
              >
                {skill}
              </span>
            ))}
            {(job.skills || []).length > 5 && (
              <span className="px-2 py-0.5 font-mono-label text-[10px] text-on-surface-variant">
                +{(job.skills || []).length - 5} more
              </span>
            )}
          </div>

          {/* Description */}
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-3 line-clamp-2 leading-relaxed">
            {job.description}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between mt-4 pt-3 border-t border-outline-variant">
            <div className="flex items-center gap-3 font-label-md text-label-md text-on-surface-variant">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">schedule</span>
                {job.postedDate}
              </span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">group</span>
                {job.applicants} applicants
              </span>
            </div>
            <Button size="sm" variant="primary" onClick={handleApply} disabled={applying}>
              {applying ? 'Applying...' : 'Apply Now'}
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
