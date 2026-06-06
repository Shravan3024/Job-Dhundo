import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Button from '../components/common/Button';
import InterviewChat from '../components/interview/InterviewChat';
import FeedbackCard from '../components/interview/FeedbackCard';
import MainLayout from '../components/layout/MainLayout';
import api from '../utils/api';

const InterviewCoachPage = () => {
  const [applications, setApplications] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState('');
  const [interviewType, setInterviewType] = useState('mixed');
  const [sessionState, setSessionState] = useState('setup'); // setup, active, completed
  const [sessionData, setSessionData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await api.get('/applications?limit=20');
        setApplications(res.data.data.applications || []);
      } catch (err) {
        console.error('Error fetching jobs:', err);
      }
    };
    fetchApplications();
  }, []);

  const startSession = async () => {
    if (!selectedJobId) return;
    setIsLoading(true);
    try {
      const res = await api.post('/interview/start', {
        jobId: selectedJobId,
        type: interviewType,
        count: 5
      });
      setSessionData(res.data.data.session);
      setSessionState('active');
    } catch (err) {
      console.error('Failed to start session', err);
    } finally {
      setIsLoading(false);
    }
  };

  const finishSession = async () => {
    // we could fetch overall feedback here if needed
    setSessionState('completed');
  };

  return (
    <MainLayout>
    <div className="space-y-8 h-full flex flex-col">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display-md text-display-md text-on-surface mb-2">Interview Coach</h1>
        <p className="font-body-md text-body-md text-on-surface-variant">Practice interviews with AI and get instant actionable feedback.</p>
      </motion.div>

      {sessionState === 'setup' && (
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto w-full mt-12 bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 shadow-sm"
        >
          <div className="space-y-8">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-primary-container text-on-primary-container rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                <span className="material-symbols-outlined text-[32px]">play_circle</span>
              </div>
              <h2 className="font-headline-sm text-headline-sm font-bold text-on-surface">Start Practice Session</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">Configure your mock interview</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant mb-2">Target Role</label>
                <select 
                  value={selectedJobId}
                  onChange={(e) => setSelectedJobId(e.target.value)}
                  className="w-full bg-surface-container border border-outline-variant text-on-surface font-body-md text-body-md rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                >
                  <option value="">-- Select a target job --</option>
                  {applications.map(app => (
                    <option key={app.jobId._id} value={app.jobId._id}>{app.jobId.title} at {app.jobId.company}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant mb-2">Interview Type</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'technical', label: 'Technical' },
                    { id: 'behavioral', label: 'Behavioral' },
                    { id: 'mixed', label: 'Mixed' }
                  ].map(type => (
                    <button
                      key={type.id}
                      onClick={() => setInterviewType(type.id)}
                      className={`px-4 py-3 font-label-sm text-label-sm rounded-xl border transition-all flex items-center justify-center ${
                        interviewType === type.id 
                          ? 'bg-primary-container border-primary/30 text-on-primary-container font-bold shadow-sm' 
                          : 'bg-surface-container-highest border-transparent text-on-surface hover:bg-surface-container hover:border-outline-variant'
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-surface-container rounded-xl p-4 flex gap-4 items-start border border-outline-variant">
                <span className="material-symbols-outlined text-[20px] text-tertiary shrink-0 mt-0.5">settings</span>
                <div>
                  <h4 className="text-on-surface font-label-md text-label-md font-bold">Session Details</h4>
                  <p className="text-on-surface-variant font-body-sm text-body-sm mt-1">
                    The AI will ask 5-7 questions based on the job description and your resume. Provide detailed answers for the best feedback.
                  </p>
                </div>
              </div>

              <Button 
                className="w-full py-4 text-lg" 
                onClick={startSession}
                disabled={!selectedJobId || isLoading}
                icon={isLoading ? "progress_activity" : "play_arrow"}
              >
                {isLoading ? "Starting..." : "Start Interview"}
              </Button>
            </div>
          </div>
        </motion.div>
      )}

      {sessionState === 'active' && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 flex flex-col h-[600px] border border-outline-variant rounded-2xl overflow-hidden bg-surface-container-lowest shadow-sm"
        >
          <div className="bg-surface-container p-4 border-b border-outline-variant flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(var(--color-primary-rgb),0.6)]"></div>
              <div>
                <h3 className="font-label-md text-label-md font-bold text-on-surface">Active Session</h3>
                <p className="font-mono-label text-[10px] text-on-surface-variant">
                  {interviewType === 'technical' ? 'Technical' : interviewType === 'behavioral' ? 'Behavioral' : 'Mixed'} Interview
                </p>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={finishSession} icon="stop_circle">
              End Session
            </Button>
          </div>
          
          <div className="flex-1 overflow-hidden">
            <InterviewChat sessionData={sessionData} onComplete={finishSession} />
          </div>
        </motion.div>
      )}

      {sessionState === 'completed' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="flex justify-between items-end">
            <div>
              <h2 className="font-headline-sm text-headline-sm font-bold text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-[28px] text-tertiary">workspace_premium</span>
                Session Complete!
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">Here's how you performed and areas to improve.</p>
            </div>
            <Button onClick={() => setSessionState('setup')} icon="replay">
              Start New Session
            </Button>
          </div>
          
          <FeedbackCard sessionId={sessionData?._id} />
        </motion.div>
      )}
    </div>
    </MainLayout>
  );
};

export default InterviewCoachPage;
