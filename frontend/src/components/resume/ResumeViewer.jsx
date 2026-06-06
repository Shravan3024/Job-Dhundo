import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import SkillTag from './SkillTag';

const sectionVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.4 },
  }),
};

export default function ResumeViewer({ data }) {
  const { user } = useAuth();
  
  const profile = data || {
    name: user?.name || 'User',
    email: user?.email || '',
    title: '',
    location: '',
    phone: '',
    linkedin: '',
    github: '',
    summary: '',
    skills: [],
    experience: [],
    education: [],
    certifications: []
  };

  const displayProfile = { ...profile, ...data };
  
  if (user) {
    displayProfile.name = user.name || displayProfile.name;
    displayProfile.email = user.email || displayProfile.email;
  }
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        custom={0}
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm"
      >
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center font-display-sm text-display-sm font-bold flex-shrink-0 shadow-sm">
            {displayProfile.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="flex-1">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">{displayProfile.name}</h2>
            <p className="font-label-lg text-label-lg text-primary">{displayProfile.title}</p>
            <div className="flex flex-wrap items-center gap-3 mt-2 font-label-md text-label-md text-on-surface-variant">
              <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">location_on</span>{displayProfile.location}</span>
              <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">mail</span>{displayProfile.email}</span>
              <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">phone</span>{displayProfile.phone}</span>
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              <a href="#" className="flex items-center gap-1 font-label-sm text-label-sm text-primary hover:text-primary-fixed transition-colors">
                <span className="material-symbols-outlined text-[16px]">link</span>{displayProfile.linkedin}
              </a>
              <a href="#" className="flex items-center gap-1 font-label-sm text-label-sm text-primary hover:text-primary-fixed transition-colors">
                <span className="material-symbols-outlined text-[16px]">link</span>{displayProfile.github}
              </a>
            </div>
          </div>
        </div>
        <p className="mt-4 font-body-sm text-body-sm text-on-surface-variant leading-relaxed">{displayProfile.summary}</p>
      </motion.div>

      {/* Skills */}
      <motion.div
        custom={1}
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm"
      >
        <h3 className="font-headline-sm text-headline-sm text-on-surface mb-4 flex items-center gap-2">
          <span className="w-1 h-5 bg-primary rounded-full" />
          Skills
        </h3>
        <div className="flex flex-wrap gap-2">
          {displayProfile.skills.map((skill, i) => (
            <SkillTag key={skill.name} skill={skill} index={i} />
          ))}
        </div>
      </motion.div>

      {/* Experience */}
      <motion.div
        custom={2}
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm"
      >
        <h3 className="font-headline-sm text-headline-sm text-on-surface mb-4 flex items-center gap-2">
          <span className="w-1 h-5 bg-tertiary rounded-full" />
          <span className="material-symbols-outlined text-tertiary text-[20px]">work</span>
          Experience
        </h3>
        <div className="space-y-6">
          {displayProfile.experience.map((exp, idx) => (
            <div key={exp.id} className={`relative pl-6 ${idx < displayProfile.experience.length - 1 ? 'pb-6 border-l border-outline-variant' : ''}`}>
              <div className="absolute left-0 top-0 w-3 h-3 rounded-full bg-primary -translate-x-1.5 border-2 border-surface-container-lowest" />
              <div className="flex flex-wrap items-baseline gap-2 mb-1">
                <h4 className="font-label-lg text-label-lg font-bold text-on-surface">{exp.title}</h4>
                <span className="font-label-md text-label-md text-tertiary">at {exp.company}</span>
              </div>
              <p className="font-mono-label text-[10px] text-on-surface-variant mb-2">{exp.startDate} — {exp.endDate} • {exp.location}</p>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-2">{exp.description}</p>
              <ul className="space-y-1">
                {exp.highlights.map((h, i) => (
                  <li key={i} className="font-body-sm text-body-sm text-on-surface-variant flex items-start gap-2">
                    <span className="text-tertiary mt-0.5">•</span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Education */}
      <motion.div
        custom={3}
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm"
      >
        <h3 className="font-headline-sm text-headline-sm text-on-surface mb-4 flex items-center gap-2">
          <span className="w-1 h-5 bg-secondary rounded-full" />
          <span className="material-symbols-outlined text-secondary text-[20px]">school</span>
          Education
        </h3>
        {displayProfile.education.map((edu) => (
          <div key={edu.degree}>
            <h4 className="font-label-lg text-label-lg font-bold text-on-surface">{edu.degree}</h4>
            <p className="font-body-md text-body-md text-on-surface-variant">{edu.institution}</p>
            <p className="font-mono-label text-[10px] text-on-surface-variant">{edu.year} • GPA: {edu.gpa}</p>
          </div>
        ))}
      </motion.div>

      {/* Certifications */}
      <motion.div
        custom={4}
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm"
      >
        <h3 className="font-headline-sm text-headline-sm text-on-surface mb-4 flex items-center gap-2">
          <span className="w-1 h-5 bg-primary rounded-full" />
          Certifications
        </h3>
        <div className="space-y-3">
          {displayProfile.certifications.map((cert) => (
            <div key={cert.name} className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <div>
                <p className="font-label-md text-label-md font-bold text-on-surface">{cert.name}</p>
                <p className="font-mono-label text-[10px] text-on-surface-variant">{cert.issuer} • {cert.year}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
