import React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  BarChart3, 
  Target, 
  Zap, 
  ArrowUpRight, 
  Globe, 
  Briefcase,
  Search,
  Filter,
  LineChart as LineChartIcon,
  PieChart as PieChartIcon
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { cn } from '../lib/utils';

const trendData = [
  { month: 'Jan', demand: 65, salary: 12 },
  { month: 'Feb', demand: 72, salary: 14 },
  { month: 'Mar', demand: 85, salary: 15 },
  { month: 'Apr', demand: 78, salary: 18 },
  { month: 'May', demand: 90, salary: 22 },
  { month: 'Jun', demand: 95, salary: 25 },
];

const skillData = [
  { name: 'Full Stack', value: 85, color: '#F37021' },
  { name: 'AI/ML', value: 70, color: '#3B82F6' },
  { name: 'Cloud', value: 65, color: '#10B981' },
  { name: 'DevOps', value: 55, color: '#8B5CF6' },
  { name: 'Cyber', value: 45, color: '#EF4444' },
];

export default function Astra() {
  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-20">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-[0.3em] border border-indigo-100">
            <TrendingUp className="w-3.5 h-3.5" />
            Astra Career Strategist
          </div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase leading-none">Market <br /><span className="text-indigo-600">Intelligence</span></h1>
          <p className="text-slate-500 font-bold max-w-xl text-lg tracking-tight leading-relaxed">
            "I'm analyzing real-time placement data from 500+ global recruiters. Your trajectory is looking promising, but we need to pivot your focus toward Cloud Architecture."
          </p>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-xl flex items-center gap-6">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center">
              <Target className="w-7 h-7 text-indigo-600" />
            </div>
            <div>
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Success Probability</div>
              <div className="text-3xl font-black text-slate-900">92.4%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-10 rounded-[48px] border border-slate-100 shadow-2xl space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center">
                <LineChartIcon className="w-6 h-6 text-brand" />
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900 tracking-tight uppercase">Demand Trajectory</h3>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global Tech Hiring Trends 2026</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-brand" />
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Demand</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-indigo-400" />
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Salary (LPA)</span>
              </div>
            </div>
          </div>

          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorDemand" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F37021" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#F37021" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorSalary" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} 
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0f172a', 
                    border: 'none', 
                    borderRadius: '16px', 
                    color: '#fff',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }} 
                />
                <Area type="monotone" dataKey="demand" stroke="#F37021" strokeWidth={4} fillOpacity={1} fill="url(#colorDemand)" />
                <Area type="monotone" dataKey="salary" stroke="#6366F1" strokeWidth={4} fillOpacity={1} fill="url(#colorSalary)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Skill Gap Analysis */}
        <div className="bg-slate-900 p-10 rounded-[48px] shadow-2xl space-y-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand/10 rounded-full blur-[100px] -z-0" />
          <div className="relative z-10 space-y-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                <PieChartIcon className="w-6 h-6 text-brand" />
              </div>
              <div>
                <h3 className="text-xl font-black text-white tracking-tight uppercase">Skill Dominance</h3>
                <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Your competitive edge</p>
              </div>
            </div>

            <div className="space-y-8">
              {skillData.map((skill, i) => (
                <div key={i} className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-black text-white uppercase tracking-widest">{skill.name}</span>
                    <span className="text-xs font-black text-brand">{skill.value}%</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.value}%` }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: skill.color }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-white/10">
              <p className="text-white/60 text-sm font-bold leading-relaxed">
                <span className="text-brand font-black">Pro Tip:</span> Your Full Stack skills are in the top 5% of LPU candidates. Focus on adding Cloud certifications to unlock Tier-1 opportunities.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Strategy Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            title: "Target Companies",
            desc: "Google, Microsoft, Atlassian, Adobe",
            icon: Globe,
            color: "text-blue-500",
            bg: "bg-blue-50"
          },
          {
            title: "Salary Benchmark",
            desc: "Expected: 18 - 24 LPA",
            icon: Briefcase,
            color: "text-emerald-500",
            bg: "bg-emerald-50"
          },
          {
            title: "Critical Pivot",
            desc: "Master System Design & Scalability",
            icon: Zap,
            color: "text-amber-500",
            bg: "bg-amber-50"
          }
        ].map((card, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10 }}
            className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-xl space-y-6 group"
          >
            <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform", card.bg)}>
              <card.icon className={cn("w-7 h-7", card.color)} />
            </div>
            <div>
              <h4 className="text-lg font-black text-slate-900 tracking-tight uppercase mb-2">{card.title}</h4>
              <p className="text-slate-500 font-bold tracking-tight">{card.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Career Roadmap */}
      <div className="bg-slate-50 p-12 rounded-[60px] border border-slate-100 space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">Strategic Roadmap</h2>
          <p className="text-slate-400 font-black uppercase tracking-widest text-[10px]">Your step-by-step path to Tier-1 placement</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-200 -translate-y-1/2 hidden md:block" />
          {[
            { step: "01", title: "Core Mastery", status: "Completed", desc: "DSA, OS, DBMS Fundamentals" },
            { step: "02", title: "Project Forge", status: "In Progress", desc: "Full Stack Scalable App" },
            { step: "03", title: "System Design", status: "Upcoming", desc: "High-level Architecture" },
            { step: "04", title: "Elite Prep", status: "Upcoming", desc: "FAANG Level Mock Rounds" }
          ].map((item, i) => (
            <div key={i} className="relative z-10 bg-white p-8 rounded-[32px] border border-slate-100 shadow-lg space-y-4 group hover:border-indigo-500 transition-all">
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg",
                item.status === "Completed" ? "bg-emerald-500 text-white" : 
                item.status === "In Progress" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-400"
              )}>
                {item.step}
              </div>
              <div>
                <h4 className="font-black text-slate-900 uppercase tracking-tight">{item.title}</h4>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">{item.status}</p>
              </div>
              <p className="text-sm text-slate-500 font-bold leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Placement Prediction Engine */}
      <div className="bg-slate-900 p-16 rounded-[60px] relative overflow-hidden group shadow-2xl">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px] -z-0" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-indigo-400 text-[9px] font-black uppercase tracking-[0.3em] border border-white/10">
              Neural Engine v4.2
            </div>
            <h2 className="text-5xl text-white font-black tracking-tighter uppercase leading-none">
              Placement <br />
              <span className="text-indigo-400">Predictor.</span>
            </h2>
            <p className="text-white/60 text-lg font-bold tracking-tight leading-relaxed">
              Based on your current trajectory, GitHub activity, and mock interview performance, Astra has calculated your probability of landing a 15+ LPA role within the next 6 months.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                <div className="text-3xl font-black text-white">88%</div>
                <div className="text-[9px] font-black text-white/40 uppercase tracking-widest mt-2">Product Based</div>
              </div>
              <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                <div className="text-3xl font-black text-white">12%</div>
                <div className="text-[9px] font-black text-white/40 uppercase tracking-widest mt-2">Service Based</div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-black text-white tracking-tighter uppercase mb-6">Optimization Required</h3>
            {[
              { label: "LeetCode Hard Consistency", value: 45, color: "bg-rose-500" },
              { label: "System Design Depth", value: 30, color: "bg-amber-500" },
              { label: "Open Source Contributions", value: 60, color: "bg-emerald-500" }
            ].map((item, i) => (
              <div key={i} className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black text-white/60 uppercase tracking-widest">{item.label}</span>
                  <span className="text-[10px] font-black text-white">{item.value}%</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    className={cn("h-full rounded-full", item.color)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
