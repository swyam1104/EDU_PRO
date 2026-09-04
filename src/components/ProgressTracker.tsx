import React from 'react';
import { motion } from 'motion/react';
import { 
  BarChart3, 
  TrendingUp, 
  Target, 
  Award, 
  CheckCircle2, 
  Clock,
  Calendar,
  ChevronRight,
  GraduationCap
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function ProgressTracker() {
  return (
    <div className="max-w-7xl mx-auto space-y-12">
      <div className="text-center">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">Progress Tracker</h1>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mt-2">Monitor your growth and celebrate your milestones</p>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {[
          { label: "Overall Completion", value: "0%", icon: () => (
            <div className="w-10 h-10 p-1 flex items-center justify-center">
              <GraduationCap className="w-8 h-8 text-[#F37021]" />
            </div>
          ), color: "text-[#F37021]", bg: "bg-white" },
          { label: "Skill Score", value: "0/1000", icon: TrendingUp, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Hours Invested", value: "0h", icon: Clock, color: "text-purple-600", bg: "bg-purple-50" },
        ].map((stat, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass p-10 rounded-[40px] border border-white/40 shadow-2xl flex items-center gap-8 group hover:bg-white transition-all duration-500"
          >
            <div className={cn("w-20 h-20 rounded-3xl flex items-center justify-center shrink-0 shadow-inner group-hover:scale-110 transition-transform duration-500", stat.bg)}>
              <stat.icon className={cn("w-10 h-10", stat.color)} />
            </div>
            <div>
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">{stat.label}</div>
              <div className="text-4xl font-black text-slate-900 tracking-tight leading-none">{stat.value}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Assessment History */}
        <div className="glass p-10 rounded-[50px] border border-white/40 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-orange-400/5 rounded-full blur-3xl -z-10" />
          
          <h3 className="text-2xl font-black text-slate-900 mb-10 flex items-center gap-4 tracking-tight">
            <div className="w-12 h-12 rounded-2xl bg-[#F37021] flex items-center justify-center shadow-xl shadow-orange-200">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            Assessment History
          </h3>
          <div className="space-y-6">
            <div className="text-center py-20">
              <p className="text-slate-400 font-black uppercase tracking-[0.2em] text-[10px]">No assessments taken yet</p>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="glass p-10 rounded-[50px] border border-white/40 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-amber-400/5 rounded-full blur-3xl -z-10" />
          
          <h3 className="text-2xl font-black text-slate-900 mb-10 flex items-center gap-4 tracking-tight">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center shadow-xl shadow-amber-200">
              <Award className="w-6 h-6 text-white" />
            </div>
            Achievements
          </h3>
          <div className="grid grid-cols-2 gap-6">
            <div className="col-span-2 text-center py-20">
              <p className="text-slate-400 font-black uppercase tracking-[0.2em] text-[10px]">Start learning to earn achievements</p>
            </div>
          </div>
          <button className="w-full mt-10 py-5 glass border border-white/40 text-[10px] font-black uppercase tracking-[0.3em] text-[#F37021] hover:bg-white hover:shadow-xl rounded-3xl transition-all flex items-center justify-center gap-3">
            View All Badges
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
