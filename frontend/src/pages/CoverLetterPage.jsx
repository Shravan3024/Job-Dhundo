import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Button from '../components/common/Button';
import MainLayout from '../components/layout/MainLayout';
import api from '../utils/api';

const CoverLetterPage = () => {
  const [applications, setApplications] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState('');
  const [tone, setTone] = useState('professional');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedLetter, setGeneratedLetter] = useState(null);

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
  
  const handleGenerate = async () => {
    if (!selectedJobId) return;
    setIsGenerating(true);
    try {
      const app = applications.find(a => a.jobId._id === selectedJobId);
      const res = await api.post('/cover-letter/generate', {
        jobTitle: app.jobId.title,
        company: app.jobId.company,
        jobDescription: app.jobId.description,
        tone: tone
      });
      setGeneratedLetter(res.data.data.coverLetter);
    } catch (err) {
      console.error('Failed to generate cover letter:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <MainLayout>
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display-md text-display-md text-on-surface mb-2">Cover Letter Studio</h1>
        <p className="font-body-md text-body-md text-on-surface-variant">Generate personalized, high-converting cover letters instantly using AI.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Generation Form */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="col-span-1 h-fit bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm"
        >
          <div className="space-y-6">
            <h2 className="font-headline-sm text-headline-sm text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-[24px] text-primary">edit_document</span>
              Letter Settings
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant mb-2">Select Target Job</label>
                <select 
                  value={selectedJobId}
                  onChange={(e) => setSelectedJobId(e.target.value)}
                  className="w-full bg-surface-container border border-outline-variant text-on-surface font-body-md text-body-md rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                >
                  <option value="">-- Select a saved job --</option>
                  {applications.map(app => (
                    <option key={app.jobId._id} value={app.jobId._id}>
                      {app.jobId.title} at {app.jobId.company}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant mb-2">Tone</label>
                <div className="grid grid-cols-2 gap-2">
                  {['professional', 'enthusiastic', 'confident', 'creative'].map(t => (
                    <button
                      key={t}
                      onClick={() => setTone(t)}
                      className={`px-3 py-2 font-label-sm text-label-sm rounded-lg border transition-all ${
                        tone === t 
                          ? 'bg-primary-container border-primary/30 text-on-primary-container shadow-sm' 
                          : 'bg-surface-container-highest border-transparent text-on-surface hover:bg-surface-container hover:border-outline-variant'
                      }`}
                    >
                      {t.charAt(0).toUpperCase() + t.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant mb-2">Key Emphasis (Optional)</label>
                <textarea 
                  placeholder="E.g., Highlight my leadership in the recent cloud migration project..."
                  className="w-full bg-surface-container border border-outline-variant text-on-surface font-body-md text-body-md rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all min-h-[100px] resize-y"
                ></textarea>
              </div>

              <Button 
                className="w-full" 
                onClick={handleGenerate}
                disabled={!selectedJobId || isGenerating}
                icon={isGenerating ? "progress_activity" : "auto_awesome"}
              >
                {isGenerating ? "Generating..." : "Generate Cover Letter"}
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Preview Area */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="col-span-1 lg:col-span-2 bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm flex flex-col"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-headline-sm text-headline-sm text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-[24px] text-tertiary">preview</span>
              Preview
            </h2>
            
            {generatedLetter && (
              <div className="flex gap-2">
                <Button variant="outline" size="sm" icon="content_copy">
                  Copy
                </Button>
                <Button variant="secondary" size="sm" icon="download">
                  Export PDF
                </Button>
              </div>
            )}
          </div>

          <div className="flex-1 bg-surface-container rounded-xl border border-outline-variant p-6 min-h-[500px]">
            {isGenerating ? (
              <div className="h-full flex flex-col items-center justify-center text-on-surface-variant space-y-4">
                <div className="relative w-16 h-16">
                  <div className="absolute inset-0 rounded-full border-4 border-outline-variant"></div>
                  <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
                </div>
                <p className="animate-pulse font-body-md text-body-md">AI is crafting your personalized cover letter...</p>
              </div>
            ) : generatedLetter ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-body-md text-body-md text-on-surface whitespace-pre-wrap leading-relaxed"
                dangerouslySetInnerHTML={{ __html: generatedLetter.replace(/\n/g, '<br/>') }}
              />
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-on-surface-variant opacity-50 space-y-4">
                <span className="material-symbols-outlined text-[64px] font-thin">description</span>
                <p className="font-body-md text-body-md">Select a job and generate a cover letter to see the preview here.</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
    </MainLayout>
  );
};

export default CoverLetterPage;
