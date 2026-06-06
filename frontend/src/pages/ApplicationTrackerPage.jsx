import React, { useState, useEffect } from 'react';
import MainLayout from '../components/layout/MainLayout';
import KanbanBoard from '../components/applications/KanbanBoard';
import StatCard from '../components/common/StatCard';
import api from '../utils/api';

const ApplicationTrackerPage = () => {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await api.get('/applications?limit=100');
        setApplications(res.data.data.applications || []);
      } catch (err) {
        console.error('Error fetching applications:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchApplications();
  }, []);

  // Calculate stats from data
  const totalApplied = applications.length;
  const interviewing = applications.filter(a => a.status === 'interview_scheduled').length;
  const offers = applications.filter(a => a.status === 'offer_received').length;
  const rejected = applications.filter(a => a.status === 'rejected').length;

  return (
    <MainLayout>
      <div className="space-y-8 h-full flex flex-col">
        <div>
          <h1 className="font-display-md text-display-md text-on-surface mb-2">Application Tracker</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">Manage your job search pipeline and track your progress.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard 
            title="Total Applications" 
            value={totalApplied.toString()} 
            icon="work"
            trend="+3 this week"
            trendUp={true}
          />
          <StatCard 
            title="Interviewing" 
            value={interviewing.toString()} 
            icon="schedule"
            trend="1 upcoming"
            trendUp={true}
          />
          <StatCard 
            title="Offers" 
            value={offers.toString()} 
            icon="verified"
            trend="Way to go!"
            trendUp={true}
          />
          <StatCard 
            title="Rejected" 
            value={rejected.toString()} 
            icon="cancel"
            trend="Keep pushing"
            trendUp={false}
          />
        </div>

        <div className="flex-1 min-h-[600px] bg-surface-container-lowest rounded-2xl border border-outline-variant p-6 overflow-x-auto shadow-sm">
          {isLoading ? (
            <div className="h-full flex items-center justify-center">
              <span className="material-symbols-outlined animate-spin text-[40px] text-primary">progress_activity</span>
            </div>
          ) : (
            <KanbanBoard applications={applications} />
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export default ApplicationTrackerPage;
