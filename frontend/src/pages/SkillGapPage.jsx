import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import MainLayout from '../components/layout/MainLayout';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import api from '../utils/api';

const SkillGapPage = () => {
  const [skillGapData, setSkillGapData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);

  const fetchSkillGap = async () => {
    setIsLoading(true);
    try {
      const res = await api.get('/skills/assessments');
      if (res.data.data && res.data.data.length > 0) {
        setSkillGapData(res.data.data[0]);
      }
    } catch (err) {
      console.error('Failed to fetch skill gap data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSkillGap();
  }, []);

  const generateAnalysis = async () => {
    setIsGenerating(true);
    try {
      const res = await api.post('/skills/gap-analysis', {
        jobTitle: 'Senior Full Stack Engineer' // We could add an input for this
      });
      setSkillGapData(res.data.data);
    } catch (err) {
      console.error('Failed to generate analysis:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  if (isLoading) {
    return (
      <MainLayout>
        <div className="flex h-[600px] items-center justify-center">
          <span className="material-symbols-outlined text-[40px] text-primary animate-spin">progress_activity</span>
        </div>
      </MainLayout>
    );
  }

  if (!skillGapData) {
    return (
      <MainLayout>
        <div className="max-w-4xl mx-auto text-center mt-20 space-y-6">
          <span className="material-symbols-outlined text-[64px] text-on-surface-variant font-thin">radar</span>
          <h2 className="font-headline-md text-headline-md text-on-surface font-bold">No Skill Gap Analysis Found</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">Generate your first skill gap analysis to find out what you need to learn for your next role.</p>
          <Button onClick={generateAnalysis} isLoading={isGenerating} icon="analytics">Generate Analysis</Button>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto space-y-8">
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-end"
        >
          <div>
            <h1 className="font-display-md text-display-md text-on-surface mb-2">Skill Gap Analysis</h1>
            <p className="font-body-md text-body-md text-on-surface-variant">Identify missing skills and follow your personalized career roadmap.</p>
          </div>
          <Button variant="outline" onClick={generateAnalysis} isLoading={isGenerating} icon="refresh">
            Refresh Analysis
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Readiness Score Card */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="col-span-1 p-6 flex flex-col items-center justify-center text-center bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-sm"
          >
            <h2 className="font-headline-sm text-headline-sm font-bold text-on-surface mb-6">Target Role Readiness</h2>
            
            <div className="relative w-48 h-48 mb-6">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" className="stroke-surface-container-highest" strokeWidth="8" />
                <motion.circle 
                  cx="50" cy="50" r="45" fill="none" 
                  className="stroke-primary" strokeWidth="8"
                  strokeDasharray="283"
                  strokeDashoffset={283 - (283 * skillGapData.overallReadiness) / 100}
                  strokeLinecap="round"
                  initial={{ strokeDashoffset: 283 }}
                  animate={{ strokeDashoffset: 283 - (283 * skillGapData.overallReadiness) / 100 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display-lg text-display-lg font-bold text-primary">
                  {skillGapData.overallReadiness}%
                </span>
                <span className="font-label-md text-label-md text-on-surface-variant mt-1">Match Score</span>
              </div>
            </div>
            
            <p className="font-body-md text-body-md text-on-surface-variant">
              You are a strong candidate for <span className="font-bold text-on-surface">Senior Frontend Developer</span> roles. 
              Closing the highlighted gaps will increase your interview rate.
            </p>
          </motion.div>

          {/* Skills Comparison */}
          <div className="col-span-1 lg:col-span-2 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="p-6 bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-sm"
            >
              <h3 className="font-headline-sm text-headline-sm text-on-surface mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-[24px] text-error">warning</span>
                Missing Critical Skills
              </h3>
              <div className="space-y-4">
                {skillGapData.missingSkills.map((skill, idx) => (
                  <div key={idx} className="bg-surface-container border border-outline-variant p-4 rounded-xl">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-label-lg text-label-lg font-bold text-on-surface">{skill.skill}</h4>
                        <Badge color={skill.importance === 'critical' ? 'error' : 'warning'} className="mt-1 uppercase tracking-wider text-[10px]">
                          {skill.importance}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-outline-variant">
                      <h5 className="font-label-sm text-label-sm text-on-surface-variant mb-2 flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">menu_book</span> Learning Resources
                      </h5>
                      <div className="space-y-2">
                        {skill.learningResources.map((res, i) => (
                          <a key={i} href={res.url} target="_blank" rel="noreferrer" className="flex items-center justify-between p-2 rounded-lg hover:bg-surface-container-highest transition-colors group">
                            <span className="font-body-sm text-body-sm text-on-surface group-hover:text-primary transition-colors">{res.title}</span>
                            <div className="flex items-center gap-3">
                              <span className="font-mono-label text-[10px] text-on-surface-variant">{res.estimatedTime}</span>
                              <span className="material-symbols-outlined text-[16px] text-on-surface-variant group-hover:text-primary transition-colors">open_in_new</span>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-6 bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-sm"
            >
              <h3 className="font-headline-sm text-headline-sm text-on-surface mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-[24px] text-tertiary">check_circle</span>
                Matched Skills
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {skillGapData.matchedSkills.map((skill, idx) => (
                  <div key={idx} className="bg-surface-container border border-outline-variant px-4 py-3 rounded-lg flex items-center justify-between">
                    <span className="font-label-md text-label-md text-on-surface">{skill.skill}</span>
                    <span className="font-mono-label text-[10px] text-on-surface-variant">{skill.proficiency}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Career Roadmap */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-8 mt-8 bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-sm"
        >
          <h2 className="font-headline-md text-headline-md font-bold text-on-surface mb-8 flex items-center gap-2">
            <span className="material-symbols-outlined text-[28px] text-primary">trending_up</span>
            Your Career Roadmap
          </h2>
          
          <div className="relative">
            {/* Vertical timeline line */}
            <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-outline-variant"></div>
            
            <div className="space-y-8">
              {skillGapData.roadmap.map((phase, idx) => (
                <div key={idx} className="relative pl-16">
                  {/* Timeline dot */}
                  <div className="absolute left-6 -translate-x-1/2 w-3 h-3 rounded-full bg-primary ring-4 ring-primary/20 mt-1.5"></div>
                  
                  <div className="bg-surface-container border border-outline-variant p-6 rounded-xl hover:border-outline transition-colors">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">{phase.phase}</h3>
                      <span className="font-label-sm text-label-sm text-tertiary bg-tertiary-container px-3 py-1 rounded-full border border-tertiary/20">
                        {phase.duration}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-label-sm text-label-sm font-bold text-on-surface-variant mb-2 uppercase tracking-wider">Target Skills</h4>
                        <div className="flex flex-wrap gap-2">
                          {phase.skills.map((skill, sIdx) => (
                            <span key={sIdx} className="bg-surface-container-highest text-on-surface font-label-md text-label-md px-3 py-1 rounded-md border border-outline-variant shadow-sm">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-label-sm text-label-sm font-bold text-on-surface-variant mb-2 uppercase tracking-wider">Milestones</h4>
                        <ul className="space-y-2">
                          {phase.milestones.map((milestone, mIdx) => (
                            <li key={mIdx} className="flex items-start gap-2 font-body-sm text-body-sm text-on-surface-variant">
                              <span className="material-symbols-outlined text-[18px] text-primary shrink-0 mt-0.5">track_changes</span>
                              <span>{milestone}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </MainLayout>
  );
};

export default SkillGapPage;
