import { motion } from 'framer-motion';
import {
  AreaChart, Area, BarChart, Bar, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, LineChart, Line
} from 'recharts';

const chartData = {
  applicationFunnel: [
    { stage: 'Saved', count: 120 },
    { stage: 'Applied', count: 47 },
    { stage: 'Interview', count: 12 },
    { stage: 'Offer', count: 3 }
  ],
  weeklyApplications: [
    { week: 'W1', applications: 12, interviews: 2, responses: 5 },
    { week: 'W2', applications: 15, interviews: 3, responses: 8 },
    { week: 'W3', applications: 8, interviews: 4, responses: 6 },
    { week: 'W4', applications: 12, interviews: 3, responses: 7 }
  ],
  skillDistribution: [
    { skill: 'React', value: 90 },
    { skill: 'Node.js', value: 85 },
    { skill: 'Python', value: 60 },
    { skill: 'AWS', value: 70 },
    { skill: 'System Design', value: 75 },
    { skill: 'TypeScript', value: 85 }
  ],
  matchTrends: [
    { date: 'Mon', avgMatch: 75, topMatch: 85 },
    { date: 'Tue', avgMatch: 78, topMatch: 88 },
    { date: 'Wed', avgMatch: 76, topMatch: 86 },
    { date: 'Thu', avgMatch: 82, topMatch: 95 },
    { date: 'Fri', avgMatch: 85, topMatch: 95 }
  ]
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card px-4 py-3 rounded-xl text-sm shadow-2xl">
      <p className="text-secondary-300 font-medium mb-1">{label}</p>
      {payload.map((entry, index) => (
        <p key={index} className="text-secondary-200" style={{ color: entry.color }}>
          {entry.name}: <span className="font-semibold">{entry.value}</span>
        </p>
      ))}
    </div>
  );
};

export function ApplicationFunnelChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="glass-card rounded-2xl p-6"
    >
      <h3 className="text-white font-semibold mb-1">Application Funnel</h3>
      <p className="text-xs text-secondary-500 mb-4">Your hiring pipeline overview</p>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData.applicationFunnel}>
            <defs>
              <linearGradient id="funnelGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis
              dataKey="stage"
              tick={{ fill: '#64748b', fontSize: 11 }}
              axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#64748b', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="count"
              stroke="#2563EB"
              strokeWidth={2}
              fill="url(#funnelGradient)"
              name="Applications"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

export function WeeklyProgressChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass-card rounded-2xl p-6"
    >
      <h3 className="text-white font-semibold mb-1">Weekly Progress</h3>
      <p className="text-xs text-secondary-500 mb-4">Applications, interviews & responses</p>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData.weeklyApplications} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis
              dataKey="week"
              tick={{ fill: '#64748b', fontSize: 11 }}
              axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
              tickLine={false}
            />
            <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: '12px', color: '#94a3b8' }}
            />
            <Bar dataKey="applications" fill="#2563EB" radius={[4, 4, 0, 0]} name="Applications" />
            <Bar dataKey="interviews" fill="#38BDF8" radius={[4, 4, 0, 0]} name="Interviews" />
            <Bar dataKey="responses" fill="#10B981" radius={[4, 4, 0, 0]} name="Responses" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

export function SkillRadarChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="glass-card rounded-2xl p-6"
    >
      <h3 className="text-white font-semibold mb-1">Skill Distribution</h3>
      <p className="text-xs text-secondary-500 mb-4">Your technical skill spread</p>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={chartData.skillDistribution} outerRadius="70%">
            <PolarGrid stroke="rgba(255,255,255,0.1)" />
            <PolarAngleAxis
              dataKey="skill"
              tick={{ fill: '#94a3b8', fontSize: 11 }}
            />
            <PolarRadiusAxis
              angle={30}
              domain={[0, 100]}
              tick={{ fill: '#475569', fontSize: 10 }}
              axisLine={false}
            />
            <Radar
              name="Skill Level"
              dataKey="value"
              stroke="#2563EB"
              fill="#2563EB"
              fillOpacity={0.2}
              strokeWidth={2}
            />
            <Tooltip content={<CustomTooltip />} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

export function MatchTrendsChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="glass-card rounded-2xl p-6"
    >
      <h3 className="text-white font-semibold mb-1">Match Score Trends</h3>
      <p className="text-xs text-secondary-500 mb-4">Average and top match scores over time</p>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData.matchTrends}>
            <defs>
              <linearGradient id="avgMatchGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis
              dataKey="date"
              tick={{ fill: '#64748b', fontSize: 11 }}
              axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
              tickLine={false}
            />
            <YAxis
              domain={[50, 100]}
              tick={{ fill: '#64748b', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '12px', color: '#94a3b8' }} />
            <Line
              type="monotone"
              dataKey="avgMatch"
              stroke="#2563EB"
              strokeWidth={2}
              dot={{ fill: '#2563EB', r: 3 }}
              name="Avg Match"
            />
            <Line
              type="monotone"
              dataKey="topMatch"
              stroke="#38BDF8"
              strokeWidth={2}
              dot={{ fill: '#38BDF8', r: 3 }}
              name="Top Match"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
