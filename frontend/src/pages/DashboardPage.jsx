import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import MainLayout from '../components/layout/MainLayout';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

export default function DashboardPage() {
  const { user } = useAuth();
  const firstName = user?.name ? user.name.split(' ')[0] : 'User';
  
  const [data, setData] = useState({
    dashboardStats: null,
    recentActivity: [],
    isLoading: true
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get('/profile/dashboard');
        setData({
          dashboardStats: res.data.data.dashboardStats,
          recentActivity: res.data.data.recentActivity,
          isLoading: false
        });
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setData(prev => ({ ...prev, isLoading: false }));
      }
    };
    fetchData();
  }, []);

  if (data.isLoading) {
    return (
      <MainLayout>
      <div className="h-[calc(100vh-100px)] flex items-center justify-center">
        <span className="material-symbols-outlined animate-spin text-[40px] text-primary">progress_activity</span>
      </div>
      </MainLayout>
    );
  }

  const { dashboardStats, recentActivity } = data;

  return (
    <MainLayout>
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Header Section */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">Career Pulse</h1>
          <p className="text-on-surface-variant font-body-md text-body-md">Welcome back, {firstName}. Your AI agent found new matches today.</p>
        </div>
        <Link to="/applications">
          <Button icon="add">Track New Application</Button>
        </Link>
      </section>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* 1. Application Tracker Summary (Col 1-4) */}
        <div className="md:col-span-4 bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant flex flex-col gap-4 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <h3 className="font-headline-sm text-headline-sm text-on-surface">Tracker</h3>
            <span className="material-symbols-outlined text-primary">analytics</span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center p-2 bg-surface-container rounded-lg">
              <span className="text-on-surface-variant font-body-sm text-body-sm">Applied</span>
              <span className="font-headline-md text-headline-md text-primary">{dashboardStats?.applications?.value || 0}</span>
            </div>
            <div className="flex justify-between items-center p-2 bg-surface-container rounded-lg">
              <span className="text-on-surface-variant font-body-sm text-body-sm">Interviews</span>
              <span className="font-headline-md text-headline-md text-tertiary">{dashboardStats?.interviews?.value || 0}</span>
            </div>
            <div className="flex justify-between items-center p-2 bg-surface-container rounded-lg">
              <span className="text-on-surface-variant font-body-sm text-body-sm">Offers</span>
              <span className="font-headline-md text-headline-md text-error">{dashboardStats?.offers?.value || 0}</span>
            </div>
          </div>
        </div>

        {/* 2. Resume Score Indicator (Col 5-8) */}
        <div className="md:col-span-4 bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant flex flex-col items-center justify-center relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="absolute inset-0 bg-primary opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none"></div>
          <h3 className="font-headline-sm text-headline-sm text-on-surface mb-4">Resume Score</h3>
          <div className="relative flex items-center justify-center w-32 h-32">
            <svg className="w-full h-full transform -rotate-90">
              <circle className="text-surface-container-highest" cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="8" fill="transparent" />
              <motion.circle 
                initial={{ strokeDashoffset: 351.85 }}
                animate={{ strokeDashoffset: 351.85 - (351.85 * (dashboardStats?.matchScore?.value || 0)) / 100 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="text-primary" 
                cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray="351.85" 
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="font-display-lg-mobile text-display-lg-mobile text-on-surface">{dashboardStats?.matchScore?.value || 0}</span>
              <span className="font-label-md text-label-md text-on-surface-variant">Optimal</span>
            </div>
          </div>
          <Link to="/resume" className="mt-4 text-primary font-label-md text-label-md flex items-center gap-1 hover:underline">
            Improve Resume <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </Link>
        </div>

        {/* 3. Skill Gap Progress (Col 9-12) */}
        <div className="md:col-span-4 bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant flex flex-col gap-4 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <h3 className="font-headline-sm text-headline-sm text-on-surface">Skill Gaps</h3>
            <span className="bg-tertiary-fixed text-on-tertiary-fixed font-mono-label text-mono-label px-2 py-1 rounded">Top Priority</span>
          </div>
          <div className="space-y-4 flex-1 mt-2">
            <div>
              <div className="flex justify-between mb-1">
                <span className="font-body-sm text-body-sm text-on-surface">Cloud Architecture</span>
                <span className="font-mono-label text-mono-label text-on-surface-variant">70%</span>
              </div>
              <div className="w-full bg-surface-container-highest rounded-full h-2">
                <motion.div initial={{ width: 0 }} animate={{ width: "70%" }} className="bg-primary h-2 rounded-full"></motion.div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="font-body-sm text-body-sm text-on-surface">Product Strategy</span>
                <span className="font-mono-label text-mono-label text-on-surface-variant">45%</span>
              </div>
              <div className="w-full bg-surface-container-highest rounded-full h-2">
                <motion.div initial={{ width: 0 }} animate={{ width: "45%" }} className="bg-primary h-2 rounded-full opacity-70"></motion.div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="font-body-sm text-body-sm text-on-surface">System Design</span>
                <span className="font-mono-label text-mono-label text-on-surface-variant">90%</span>
              </div>
              <div className="w-full bg-surface-container-highest rounded-full h-2">
                <motion.div initial={{ width: 0 }} animate={{ width: "90%" }} className="bg-primary h-2 rounded-full"></motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Match Analytics Chart (Col 1-7) */}
        <div className="md:col-span-7 bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant h-64 flex flex-col relative hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Match Trends</h3>
              <p className="text-on-surface-variant font-body-sm text-body-sm">AI Recommendation Accuracy</p>
            </div>
            <select className="bg-surface-container border-none rounded-lg font-label-md text-label-md px-4 py-2 focus:ring-2 focus:ring-primary outline-none">
              <option>Last 30 Days</option>
              <option>Last 90 Days</option>
            </select>
          </div>
          {/* Mock Chart Visualization */}
          <div className="flex-1 flex items-end gap-2 md:gap-6 px-2">
            <motion.div initial={{ height: 0 }} animate={{ height: "40%" }} className="flex-1 bg-primary-fixed hover:bg-primary transition-colors rounded-t-lg cursor-help" title="June: 40%"></motion.div>
            <motion.div initial={{ height: 0 }} animate={{ height: "65%" }} className="flex-1 bg-primary-fixed hover:bg-primary transition-colors rounded-t-lg cursor-help" title="July: 65%"></motion.div>
            <motion.div initial={{ height: 0 }} animate={{ height: "55%" }} className="flex-1 bg-primary-fixed hover:bg-primary transition-colors rounded-t-lg cursor-help" title="Aug: 55%"></motion.div>
            <motion.div initial={{ height: 0 }} animate={{ height: "80%" }} className="flex-1 bg-primary-fixed hover:bg-primary transition-colors rounded-t-lg cursor-help" title="Sept: 80%"></motion.div>
            <motion.div initial={{ height: 0 }} animate={{ height: "72%" }} className="flex-1 bg-primary-fixed hover:bg-primary transition-colors rounded-t-lg cursor-help" title="Oct: 72%"></motion.div>
            <motion.div initial={{ height: 0 }} animate={{ height: "95%" }} className="flex-1 bg-primary hover:bg-primary-container transition-colors rounded-t-lg cursor-help" title="Nov: 95%"></motion.div>
          </div>
          <div className="flex justify-between mt-2 text-on-surface-variant font-mono-label text-mono-label px-2">
            <span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span>
          </div>
        </div>

        {/* 5. Top AI Recommended Jobs (Col 8-12) */}
        <div className="md:col-span-5 bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant flex flex-col gap-4 h-64 overflow-hidden hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <h3 className="font-headline-sm text-headline-sm text-on-surface">Smart Matches</h3>
            <button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-all">refresh</button>
          </div>
          <div className="space-y-2 overflow-y-auto pr-2 custom-scrollbar">
            {/* Job Card 1 */}
            <div className="group p-3 rounded-lg border-l-4 border-primary bg-surface-container hover:bg-surface-container-high transition-all cursor-pointer flex justify-between items-center">
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded bg-surface-container-lowest flex items-center justify-center text-primary font-bold shadow-sm">G</div>
                <div>
                  <h4 className="font-label-md text-label-md text-on-surface">Senior Product Designer</h4>
                  <p className="text-on-surface-variant font-body-sm text-body-sm">Global Tech Inc.</p>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="bg-tertiary-fixed text-on-tertiary-fixed font-mono-label text-mono-label px-2 py-1 rounded flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">bolt</span> 98%
                </span>
              </div>
            </div>
            {/* Job Card 2 */}
            <div className="group p-3 rounded-lg border-l-4 border-outline-variant bg-surface-container hover:bg-surface-container-high transition-all cursor-pointer flex justify-between items-center">
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded bg-surface-container-lowest flex items-center justify-center text-tertiary font-bold shadow-sm">S</div>
                <div>
                  <h4 className="font-label-md text-label-md text-on-surface">UX Architect</h4>
                  <p className="text-on-surface-variant font-body-sm text-body-sm">Stratford Solutions</p>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="bg-surface-container-highest text-on-surface-variant font-mono-label text-mono-label px-2 py-1 rounded flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">bolt</span> 92%
                </span>
              </div>
            </div>
            {/* Job Card 3 */}
            <div className="group p-3 rounded-lg border-l-4 border-outline-variant bg-surface-container hover:bg-surface-container-high transition-all cursor-pointer flex justify-between items-center">
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded bg-surface-container-lowest flex items-center justify-center text-primary font-bold shadow-sm">P</div>
                <div>
                  <h4 className="font-label-md text-label-md text-on-surface">Interface Lead</h4>
                  <p className="text-on-surface-variant font-body-sm text-body-sm">Prism Design</p>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="bg-surface-container-highest text-on-surface-variant font-mono-label text-mono-label px-2 py-1 rounded flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">bolt</span> 89%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer / Interactive Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
        <div className="bg-surface-container-lowest p-8 rounded-2xl ai-glow border border-primary/20 flex flex-col md:flex-row items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-tertiary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[48px] text-white" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
          </div>
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface mb-2">Next Step: Interview Prep</h2>
            <p className="text-on-surface-variant font-body-md text-body-md mb-4">You have a mock interview scheduled with your AI agent for 'Global Tech' tomorrow at 10 AM.</p>
            <Link to="/interview">
              <Button variant="accent">Start Coaching Session</Button>
            </Link>
          </div>
        </div>
        
        <div className="bg-surface-container-high p-8 rounded-2xl flex flex-col justify-center">
          <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">Career Roadmap</h3>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-2">
              <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center border-2 border-surface-container-high font-bold text-xs text-on-primary-fixed">JD</div>
              <div className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center border-2 border-surface-container-high font-bold text-xs text-on-tertiary-fixed">AL</div>
              <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center text-xs font-bold border-2 border-surface-container-high">+12</div>
            </div>
            <p className="text-on-surface-variant font-body-sm text-body-sm">Join 1,200+ candidates optimizing their path to Senior Lead roles.</p>
          </div>
          <div className="mt-4 flex gap-2">
            <span className="bg-surface-container-lowest px-4 py-1 rounded-full font-label-md text-label-md text-on-surface border border-outline-variant shadow-sm">Design Strategy</span>
            <span className="bg-surface-container-lowest px-4 py-1 rounded-full font-label-md text-label-md text-on-surface border border-outline-variant shadow-sm">Leadership</span>
          </div>
        </div>
      </section>
    </motion.div>
    </MainLayout>
  );
}
