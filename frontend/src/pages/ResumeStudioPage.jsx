import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ResumeUploader from '../components/resume/ResumeUploader';
import ResumeViewer from '../components/resume/ResumeViewer';
import AgentActivityPanel from '../components/dashboard/AgentActivityPanel';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import MainLayout from '../components/layout/MainLayout';
import api from '../utils/api';

const tabs = [
  { id: 'upload', label: 'Upload', icon: 'upload' },
  { id: 'resumes', label: 'My Resumes', icon: 'description' },
  { id: 'tailor', label: 'Tailor', icon: 'tune' },
];

export default function ResumeStudioPage() {
  const [activeTab, setActiveTab] = useState('upload');
  const [uploaded, setUploaded] = useState(false);
  const [parsedResume, setParsedResume] = useState(null);
  const [uploadStatus, setUploadStatus] = useState('idle'); // idle, uploading, completed
  const [progress, setProgress] = useState(0);
  const [savedResumes, setSavedResumes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (activeTab === 'resumes' || activeTab === 'tailor') {
      const fetchResumes = async () => {
        setIsLoading(true);
        try {
          const res = await api.get('/resume');
          setSavedResumes(res.data.data || []);
        } catch (err) {
          console.error('Failed to fetch resumes:', err);
        } finally {
          setIsLoading(false);
        }
      };
      fetchResumes();
    }
  }, [activeTab]);

  // Compute dynamic steps for the AgentActivityPanel
  const getAnalysisSteps = () => {
    return [
      { 
        id: 's1', 
        label: 'File Uploaded', 
        status: uploadStatus === 'idle' ? 'pending' : 'completed', 
        timestamp: uploadStatus !== 'idle' ? 'Just now' : null, 
        detail: 'PDF validated' 
      },
      { 
        id: 's2', 
        label: 'Text Extracted', 
        status: uploadStatus === 'idle' ? 'pending' : (progress >= 30 ? 'completed' : 'in_progress'), 
        timestamp: progress >= 30 ? 'Just now' : null, 
        detail: 'OCR processing' 
      },
      { 
        id: 's3', 
        label: 'Parsing Resume', 
        status: progress < 30 ? 'pending' : (progress >= 60 ? 'completed' : 'in_progress'), 
        timestamp: progress >= 60 ? 'Just now' : null, 
        detail: 'Identifying sections' 
      },
      { 
        id: 's4', 
        label: 'Extracting Skills', 
        status: progress < 60 ? 'pending' : (progress >= 90 ? 'completed' : 'in_progress'), 
        timestamp: progress >= 90 ? 'Just now' : null, 
        detail: 'NLP analysis' 
      },
      { 
        id: 's5', 
        label: 'Scoring Resume', 
        status: progress < 90 ? 'pending' : (uploadStatus === 'completed' ? 'completed' : 'in_progress'), 
        timestamp: uploadStatus === 'completed' ? 'Just now' : null, 
        detail: 'ATS compatibility' 
      },
    ];
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div>
            <h1 className="font-display-md text-display-md text-on-surface mb-2">Resume Studio</h1>
            <p className="font-body-md text-body-md text-on-surface-variant">Upload, analyze, and tailor your resume with AI</p>
          </div>
          <Button icon="download" variant="secondary">
            Download PDF
          </Button>
        </motion.div>

        {/* Tabs */}
        <div className="flex items-center gap-1 bg-surface-container rounded-xl p-1 w-fit border border-outline-variant">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-label-md text-label-md transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'upload' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <ResumeUploader 
                onUpload={(data) => {
                  setUploaded(true);
                  setParsedResume(data.parseResult);
                  setUploadStatus('completed');
                  setProgress(100);
                }}
                onProgress={(p) => {
                  setUploadStatus('uploading');
                  setProgress(p);
                }}
                onError={() => {
                  setUploadStatus('idle');
                  setProgress(0);
                }}
              />
              {uploaded && <ResumeViewer data={parsedResume} />}
            </div>
            <div className="space-y-6">
              <AgentActivityPanel
                title="Resume Analysis"
                steps={getAnalysisSteps()}
              />
            </div>
          </div>
        )}

        {activeTab === 'resumes' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedResumes.map((resume, i) => (
              <motion.div
                key={resume.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 group hover:shadow-md hover:bg-surface-container transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary-container text-on-primary-container group-hover:bg-primary group-hover:text-on-primary transition-colors shadow-sm">
                    <span className="material-symbols-outlined text-[32px]">description</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-label-lg text-label-lg font-bold text-on-surface truncate">{resume.fileName || resume.title || 'Resume'}</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">{resume.fileType ? resume.fileType.toUpperCase() : 'PDF'} • {new Date(resume.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between p-3 bg-surface-container rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full relative">
                      <svg className="w-12 h-12 -rotate-90" viewBox="0 0 36 36">
                        <circle cx="18" cy="18" r="15" fill="none" className="stroke-surface-container-highest" strokeWidth="3" />
                        <circle
                          cx="18"
                          cy="18"
                          r="15"
                          fill="none"
                          stroke={resume.atsScore >= 85 ? 'var(--color-primary)' : resume.atsScore >= 70 ? 'var(--color-tertiary)' : 'var(--color-error)'}
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeDasharray={`${((resume.atsScore || 0) / 100) * 94.2} 94.2`}
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center font-label-md text-label-md font-bold text-on-surface">
                        {resume.atsScore || 'N/A'}
                      </span>
                    </div>
                    <span className="font-label-md text-label-md text-on-surface-variant">ATS Score</span>
                  </div>
                  {resume.tailoredFor?.company && (
                    <Badge color="accent" size="sm">
                      Tailored: {resume.tailoredFor.company}
                    </Badge>
                  )}
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <Button size="sm" variant="outline" className="flex-1">View</Button>
                  <Button size="sm" variant="primary" className="flex-1">Edit</Button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {activeTab === 'tailor' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Settings */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 space-y-6 shadow-sm"
            >
              <h3 className="font-headline-sm text-headline-sm text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[24px]">tune</span>
                Tailor Resume
              </h3>

              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant mb-2">Select Resume</label>
                <select className="w-full bg-surface-container border border-outline-variant rounded-xl p-3 font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary focus:outline-none">
                  {savedResumes.map((r) => (
                    <option key={r._id}>{r.title || r.fileName || 'Resume'}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant mb-2">Target Job</label>
                <select className="w-full bg-surface-container border border-outline-variant rounded-xl p-3 font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary focus:outline-none">
                  <option>Senior Frontend Developer - Google</option>
                  <option>React Lead Engineer - Stripe</option>
                  <option>Full Stack Engineer - Microsoft</option>
                  <option>Frontend Architect - Razorpay</option>
                </select>
              </div>

              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant mb-3">Optimization Focus</label>
                <div className="flex flex-wrap gap-2">
                  {['Keywords', 'Skills Match', 'ATS Format', 'Action Verbs', 'Quantify Impact'].map((focus) => (
                    <button
                      key={focus}
                      className="px-4 py-2 font-label-sm text-label-sm bg-primary-container text-on-primary-container border border-primary/20 rounded-full hover:bg-primary hover:text-on-primary transition-colors shadow-sm"
                    >
                      {focus}
                    </button>
                  ))}
                </div>
              </div>

              <Button className="w-full" icon="auto_awesome">
                Tailor My Resume
              </Button>
            </motion.div>

            {/* Preview */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm"
            >
              <h3 className="font-headline-sm text-headline-sm text-on-surface mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[24px]">preview</span>
                Preview Changes
              </h3>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-tertiary-container/30 border border-tertiary/20">
                  <p className="font-label-md text-label-md font-bold text-tertiary mb-1 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">check_circle</span> Added Keywords
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface">Added "micro-frontends", "design systems", "performance optimization" to match job requirements.</p>
                </div>
                <div className="p-4 rounded-xl bg-primary-container/30 border border-primary/20">
                  <p className="font-label-md text-label-md font-bold text-primary mb-1 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">trending_up</span> Enhanced Impact
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface">Quantified achievements: "Led migration" → "Led migration of 100K-user platform, improving performance by 45%"</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary-container/30 border border-secondary/20">
                  <p className="font-label-md text-label-md font-bold text-secondary mb-1 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">bolt</span> Skills Reordered
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface">Prioritized React, TypeScript, and Next.js to match the top required skills for this role.</p>
                </div>
                <div className="p-4 rounded-xl bg-primary-fixed/50 border border-primary/20">
                  <p className="font-label-md text-label-md font-bold text-primary mb-1 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">my_location</span> ATS Optimized
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface">Reformatted sections for ATS parsing. Score improvement: 78 → 94.</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
