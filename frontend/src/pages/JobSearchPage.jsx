import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import JobCard from '../components/jobs/JobCard';
import JobFilters from '../components/jobs/JobFilters';
import MainLayout from '../components/layout/MainLayout';
import api from '../utils/api';

const sortOptions = [
  { value: 'match', label: 'Match Score' },
  { value: 'date', label: 'Most Recent' },
  { value: 'salary', label: 'Salary' },
  { value: 'applicants', label: 'Least Applicants' },
];

export default function JobSearchPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('match');
  const [viewMode, setViewMode] = useState('list');
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (searchQuery) queryParams.append('q', searchQuery);
        
        const res = await api.get(`/jobs/search?${queryParams.toString()}`);
        if (res.data.success) {
          setJobs(res.data.data.jobs);
        }
      } catch (err) {
        console.error('Failed to fetch jobs', err);
      } finally {
        setLoading(false);
      }
    };
    
    // Add a small debounce
    const timeout = setTimeout(fetchJobs, 500);
    return () => clearTimeout(timeout);
  }, [searchQuery]);

  const filteredJobs = [...jobs]
    .sort((a, b) => {
      if (sortBy === 'match') return (b.matchScore || 0) - (a.matchScore || 0);
      if (sortBy === 'applicants') return (a.applicants || 0) - (b.applicants || 0);
      return 0;
    });

  return (
    <MainLayout>
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display-md text-display-md text-on-surface mb-2">Job Search</h1>
        <p className="font-body-md text-body-md text-on-surface-variant">Discover jobs matched to your skills by AI</p>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-4 shadow-sm"
      >
        <div className="flex flex-col sm:flex-row items-stretch gap-3">
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[20px] text-on-surface-variant">search</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, company, or skill..."
              className="w-full pl-12 pr-4 py-3 bg-surface-container border border-outline-variant rounded-xl text-on-surface placeholder-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary font-body-md text-body-md"
            />
          </div>
          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 font-body-sm text-body-sm bg-surface-container border border-outline-variant rounded-xl text-on-surface min-w-[160px] focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <div className="hidden sm:flex items-center bg-surface-container rounded-xl overflow-hidden border border-outline-variant">
              <button
                onClick={() => setViewMode('list')}
                className={`p-3 transition-colors flex items-center justify-center ${viewMode === 'list' ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:bg-surface-container-highest'}`}
              >
                <span className="material-symbols-outlined text-[20px]">view_list</span>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-3 transition-colors flex items-center justify-center ${viewMode === 'grid' ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:bg-surface-container-highest'}`}
              >
                <span className="material-symbols-outlined text-[20px]">grid_view</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          Showing <span className="text-on-surface font-bold">{filteredJobs.length}</span> jobs
          {searchQuery && (
            <span> for "<span className="text-primary font-bold">{searchQuery}</span>"</span>
          )}
        </p>
      </div>

      {/* Main Content */}
      <div className="flex gap-6">
        {/* Filters Sidebar */}
        <div className="hidden lg:block w-72 flex-shrink-0">
          <JobFilters />
        </div>

        {/* Job List */}
        <div className="flex-1">
          <div className="lg:hidden mb-4">
            <JobFilters />
          </div>
          <div className={`${viewMode === 'grid' ? 'grid grid-cols-1 xl:grid-cols-2 gap-4' : 'space-y-4'}`}>
            {filteredJobs.map((job, index) => (
              <JobCard key={job.id} job={job} index={index} />
            ))}
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-16">
              <span className="material-symbols-outlined animate-spin text-[40px] text-primary mb-4">progress_activity</span>
              <p className="font-body-md text-body-md text-on-surface-variant">AI is discovering jobs for you...</p>
            </div>
          ) : filteredJobs.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <span className="material-symbols-outlined text-[48px] text-on-surface-variant mx-auto mb-4">search_off</span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface mb-1">No jobs found</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Try adjusting your search or filters</p>
            </motion.div>
          ) : null}
        </div>
      </div>
    </div>
    </MainLayout>
  );
}
