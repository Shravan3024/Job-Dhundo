import { useState } from 'react';
import { motion } from 'framer-motion';
import { FunnelIcon, XMarkIcon } from '@heroicons/react/24/outline';

const locations = ['All Locations', 'Bangalore', 'Hyderabad', 'Chennai', 'Gurgaon', 'Pune', 'Remote'];
const jobTypes = ['All Types', 'Full-time', 'Part-time', 'Contract', 'Internship'];
const experienceLevels = ['All Levels', 'Entry Level', 'Mid Level', 'Senior', 'Staff/Principal', 'Lead'];
const skillOptions = ['React', 'TypeScript', 'JavaScript', 'Node.js', 'Python', 'AWS', 'Docker', 'GraphQL', 'Next.js', 'Vue.js'];
const salaryRanges = ['Any Salary', '₹10-20 LPA', '₹20-35 LPA', '₹35-50 LPA', '₹50+ LPA'];

export default function JobFilters({ onFilter }) {
  const [filters, setFilters] = useState({
    location: 'All Locations',
    jobType: 'All Types',
    experience: 'All Levels',
    salary: 'Any Salary',
    skills: [],
    remoteOnly: false,
  });

  const [isOpen, setIsOpen] = useState(false);

  const toggleSkill = (skill) => {
    setFilters((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  const clearFilters = () => {
    setFilters({
      location: 'All Locations',
      jobType: 'All Types',
      experience: 'All Levels',
      salary: 'Any Salary',
      skills: [],
      remoteOnly: false,
    });
  };

  const activeFilterCount =
    (filters.location !== 'All Locations' ? 1 : 0) +
    (filters.jobType !== 'All Types' ? 1 : 0) +
    (filters.experience !== 'All Levels' ? 1 : 0) +
    (filters.salary !== 'Any Salary' ? 1 : 0) +
    filters.skills.length +
    (filters.remoteOnly ? 1 : 0);

  const filterContent = (
    <div className="space-y-6">
      {/* Location */}
      <div>
        <label className="block text-sm font-medium text-secondary-300 mb-2">Location</label>
        <select
          value={filters.location}
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
          className="w-full text-sm"
        >
          {locations.map((loc) => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>
      </div>

      {/* Job Type */}
      <div>
        <label className="block text-sm font-medium text-secondary-300 mb-2">Job Type</label>
        <select
          value={filters.jobType}
          onChange={(e) => setFilters({ ...filters, jobType: e.target.value })}
          className="w-full text-sm"
        >
          {jobTypes.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      {/* Experience */}
      <div>
        <label className="block text-sm font-medium text-secondary-300 mb-2">Experience Level</label>
        <select
          value={filters.experience}
          onChange={(e) => setFilters({ ...filters, experience: e.target.value })}
          className="w-full text-sm"
        >
          {experienceLevels.map((level) => (
            <option key={level} value={level}>{level}</option>
          ))}
        </select>
      </div>

      {/* Salary */}
      <div>
        <label className="block text-sm font-medium text-secondary-300 mb-2">Salary Range</label>
        <select
          value={filters.salary}
          onChange={(e) => setFilters({ ...filters, salary: e.target.value })}
          className="w-full text-sm"
        >
          {salaryRanges.map((range) => (
            <option key={range} value={range}>{range}</option>
          ))}
        </select>
      </div>

      {/* Skills */}
      <div>
        <label className="block text-sm font-medium text-secondary-300 mb-2">Skills</label>
        <div className="flex flex-wrap gap-2">
          {skillOptions.map((skill) => (
            <button
              key={skill}
              onClick={() => toggleSkill(skill)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all duration-200 ${
                filters.skills.includes(skill)
                  ? 'bg-primary/20 border-primary/50 text-primary-300'
                  : 'bg-white/5 border-white/10 text-secondary-400 hover:border-white/20 hover:text-secondary-200'
              }`}
            >
              {skill}
            </button>
          ))}
        </div>
      </div>

      {/* Remote Only */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setFilters({ ...filters, remoteOnly: !filters.remoteOnly })}
          className={`w-10 h-5 rounded-full transition-colors duration-200 relative ${
            filters.remoteOnly ? 'bg-primary' : 'bg-secondary-600'
          }`}
        >
          <div
            className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-transform duration-200 ${
              filters.remoteOnly ? 'translate-x-5' : 'translate-x-0.5'
            }`}
          />
        </button>
        <span className="text-sm text-secondary-300">Remote only</span>
      </div>

      {/* Actions */}
      {activeFilterCount > 0 && (
        <button
          onClick={clearFilters}
          className="w-full py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-colors flex items-center justify-center gap-2"
        >
          <XMarkIcon className="w-4 h-4" />
          Clear all filters ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden flex items-center gap-2 px-4 py-2 glass-card rounded-xl text-sm text-secondary-300 hover:text-white transition-colors"
      >
        <FunnelIcon className="w-4 h-4" />
        Filters
        {activeFilterCount > 0 && (
          <span className="w-5 h-5 rounded-full bg-primary text-white text-xs flex items-center justify-center">
            {activeFilterCount}
          </span>
        )}
      </button>

      {/* Mobile Filter Panel */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden glass-card rounded-2xl p-6 mb-4"
        >
          {filterContent}
        </motion.div>
      )}

      {/* Desktop Sidebar */}
      <div className="hidden lg:block glass-card rounded-2xl p-6 sticky top-24">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-semibold text-white flex items-center gap-2">
            <FunnelIcon className="w-4 h-4 text-accent" />
            Filters
          </h3>
          {activeFilterCount > 0 && (
            <span className="px-2 py-0.5 text-xs bg-primary/20 text-primary-300 rounded-full">
              {activeFilterCount} active
            </span>
          )}
        </div>
        {filterContent}
      </div>
    </>
  );
}
