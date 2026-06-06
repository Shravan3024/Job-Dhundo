import { motion } from 'framer-motion';

const categoryColors = {
  Frontend: 'bg-blue-500/15 text-blue-400 border-blue-500/25',
  Backend: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
  Language: 'bg-purple-500/15 text-purple-400 border-purple-500/25',
  Cloud: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
  DevOps: 'bg-orange-500/15 text-orange-400 border-orange-500/25',
  Tools: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/25',
  Design: 'bg-pink-500/15 text-pink-400 border-pink-500/25',
  Testing: 'bg-teal-500/15 text-teal-400 border-teal-500/25',
};

export default function SkillTag({ skill, index = 0, showLevel = true }) {
  const colors = categoryColors[skill.category] || categoryColors.Tools;
  const levelWidth = `${skill.level}%`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.03, duration: 0.3 }}
      className={`group relative px-3 py-1.5 rounded-lg border text-xs font-medium transition-all duration-200 hover:scale-105 cursor-default ${colors}`}
    >
      <span>{skill.name}</span>
      {showLevel && (
        <span className="ml-1.5 opacity-60">{skill.level}%</span>
      )}

      {/* Hover tooltip */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
        <div className="glass px-3 py-1.5 rounded-lg text-[10px] text-white whitespace-nowrap">
          {skill.category} • {skill.level}% proficiency
        </div>
      </div>
    </motion.div>
  );
}
