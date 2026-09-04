import React from 'react';
import { motion } from 'motion/react';
import { 
  Zap, 
  Clock, 
  CheckCircle, 
  TrendingUp, 
  ArrowRight,
  BookOpen,
  FileText,
  Award,
  Quote,
  GraduationCap,
  MessageSquare,
  Sparkles,
  ShieldCheck,
  Cpu
} from 'lucide-react';
import { cn } from '../lib/utils';
import { UserProfile } from '../types';

const agents = [
  { 
    id: 'prep', 
    name: 'Prep Agent', 
    role: 'Interview Architect', 
    desc: 'Company-specific prep guides and role-based strategy.',
    icon: ShieldCheck, 
    color: 'text-blue-600', 
    bg: 'bg-blue-50',
    border: 'border-blue-100',
    status: 'Ready to Prep'
  },
  { 
    id: 'mentor', 
    name: 'Mentor AI', 
    role: 'Knowledge Architect', 
    desc: 'Personalized learning paths and curriculum mastery.',
    icon: BookOpen, 
    color: 'text-blue-500', 
    bg: 'bg-blue-50',
    border: 'border-blue-100',
    status: 'Ready to Teach'
  },
  { 
    id: 'echo', 
    name: 'Echo Coach', 
    role: 'Interview Strategist', 
    desc: 'Real-time mock interviews and behavioral analysis.',
    icon: Zap, 
    color: 'text-purple-500', 
    bg: 'bg-purple-50',
    border: 'border-purple-100',
    status: 'Analyzing Trends'
  },
  { 
    id: 'scribe', 
    name: 'Scribe AI', 
    role: 'Content Architect', 
    desc: 'Smart note generation and technical documentation.',
    icon: FileText, 
    color: 'text-emerald-500', 
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
    status: 'Synthesizing Data'
  },
  { 
    id: 'forge', 
    name: 'Forge Builder', 
    role: 'Identity Architect', 
    desc: 'ATS-optimized resume building and professional branding.',
    icon: Cpu, 
    color: 'text-amber-500', 
    bg: 'bg-amber-50',
    border: 'border-amber-100',
    status: 'Optimizing Profiles'
  },
  { 
    id: 'validator', 
    name: 'Validator', 
    role: 'Credential Agent', 
    desc: 'Verified achievements and professional certifications.',
    icon: Award, 
    color: 'text-rose-500', 
    bg: 'bg-rose-50',
    border: 'border-rose-100',
    status: 'Securing Badges'
  },
  { 
    id: 'astra', 
    name: 'Astra', 
    role: 'Career Strategist', 
    desc: 'Placement analytics and market trend forecasting.',
    icon: TrendingUp, 
    color: 'text-indigo-500', 
    bg: 'bg-indigo-50',
    border: 'border-indigo-100',
    status: 'Forecasting Success'
  }
];

export default function Dashboard({ user, onAction }: { user: UserProfile, onAction: (tab: string) => void }) {
  return (
    <div className="max-w-7xl mx-auto space-y-20 relative">
      {/* Faded LPU Logo Background */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] lg:w-[600px] h-[300px] lg:h-[600px] opacity-[0.06] pointer-events-none -z-10 select-none">
        <img 
          src="https://storage.googleapis.com/static.antigravity.dev/ais/67f5e714644026002c918349/lpu-logo.png" 
          alt="LPU Logo" 
          className="w-full h-full object-contain grayscale"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12 lg:gap-16">
        <div className="space-y-6 lg:space-y-8 max-w-2xl text-center lg:text-left">
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-slate-900 text-white text-[9px] lg:text-[10px] font-black uppercase tracking-[0.4em] border border-white/10 shadow-2xl">
            <Sparkles className="w-4 h-4 text-brand animate-pulse" />
            Agentic AI Ecosystem Active
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-slate-900 tracking-tighter uppercase leading-[0.9]">
            Your Personal <br />
            <span className="text-brand">Placement Squad.</span>
          </h1>
          <p className="text-slate-500 font-bold text-lg lg:text-xl tracking-tight leading-relaxed">
            Meet your AI Agents—personalized placement coordinators living on your device.
          </p>
        </div>
        
        <div className="bg-white p-8 lg:p-10 rounded-[32px] lg:rounded-[48px] border border-slate-100 shadow-2xl flex items-center gap-6 lg:gap-8 group hover:border-brand transition-all duration-700 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand/5 rounded-full blur-3xl -z-10" />
          <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-2xl lg:rounded-3xl bg-slate-900 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-700">
            <GraduationCap className="w-8 h-8 lg:w-10 lg:h-10 text-brand" />
          </div>
          <div>
            <div className="text-[9px] lg:text-[10px] font-black text-slate-400 uppercase tracking-[0.5em] leading-none mb-3">Placement Readiness</div>
            <div className="text-3xl lg:text-4xl font-black text-slate-900 leading-none tracking-tighter">840 <span className="text-slate-300 text-xl lg:text-2xl">/ 1000</span></div>
          </div>
        </div>
      </div>

      {/* Placement Mentor Big Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative group cursor-pointer"
        onClick={() => onAction('chat')}
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-brand to-orange-600 rounded-[40px] lg:rounded-[60px] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative bg-white p-8 lg:p-12 rounded-[40px] lg:rounded-[60px] border border-slate-100 shadow-2xl flex flex-col lg:flex-row items-center gap-8 lg:gap-12 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand/5 rounded-full blur-[100px] -z-0" />
          
          <div className="lg:w-1/3 space-y-6 lg:space-y-8 relative z-10 text-center lg:text-left">
            <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-[24px] lg:rounded-[32px] bg-slate-900 flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-700 mx-auto lg:mx-0">
              <MessageSquare className="w-10 h-10 lg:w-12 lg:h-12 text-brand" />
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-black text-slate-900 tracking-tighter uppercase mb-4">Placement <br />Mentor Chatbot</h2>
              <p className="text-base lg:text-lg text-slate-500 font-bold tracking-tight leading-relaxed">
                Your 24/7 career companion. Ask anything about LPU placements.
              </p>
            </div>
          </div>

          <div className="lg:w-2/3 w-full bg-slate-50 rounded-[32px] lg:rounded-[40px] p-6 lg:p-8 border border-slate-100 relative group-hover:bg-white transition-colors duration-700">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-lg lg:rounded-xl bg-slate-900 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 lg:w-5 lg:h-5 text-brand" />
                </div>
                <div className="bg-white p-4 lg:p-5 rounded-2xl rounded-tl-none shadow-sm border border-slate-100 max-w-[90%] lg:max-w-[80%]">
                  <p className="text-xs lg:text-sm font-bold text-slate-700">"Hi {user.name}! I've analyzed the latest patterns. Want to see the top questions?"</p>
                </div>
              </div>
            </div>
            <div className="mt-6 lg:mt-8 flex items-center justify-between bg-white p-3 lg:p-4 rounded-xl lg:rounded-2xl border border-slate-100 shadow-inner">
              <span className="text-[10px] lg:text-xs font-bold text-slate-300 px-4">Type your question...</span>
              <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-lg lg:rounded-xl bg-brand flex items-center justify-center text-white">
                <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Agents Grid */}
      <div className="space-y-8 lg:space-y-12">
        <div className="flex flex-col sm:flex-row items-center justify-between border-b border-slate-100 pb-8 gap-6">
          <h3 className="text-2xl lg:text-3xl font-black text-slate-900 tracking-tighter uppercase">Active AI Agents</h3>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {agents.slice(0, 4).map((agent, i) => (
                <div key={i} className={cn("w-8 h-8 lg:w-10 lg:h-10 rounded-full border-4 border-white shadow-lg flex items-center justify-center", agent.bg)}>
                  <agent.icon className={cn("w-3 h-3 lg:w-4 lg:h-4", agent.color)} />
                </div>
              ))}
            </div>
            <span className="text-[9px] lg:text-[10px] font-black text-slate-400 uppercase tracking-widest">7 Agents Online</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {agents.map((agent, i) => (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-slate-900 rounded-[40px] lg:rounded-[60px] translate-y-4 translate-x-2 opacity-0 group-hover:opacity-10 transition-all duration-500" />
              <div className="bg-white p-8 lg:p-12 rounded-[40px] lg:rounded-[60px] border border-slate-100 shadow-2xl relative overflow-hidden group-hover:border-brand transition-all duration-700 h-full flex flex-col justify-between">
                <div className="space-y-6 lg:space-y-8">
                  <div className="flex items-start justify-between">
                    <div className={cn("w-16 h-16 lg:w-20 lg:h-20 rounded-[24px] lg:rounded-[32px] flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:rotate-6 transition-all duration-700", agent.bg)}>
                      <agent.icon className={cn("w-8 h-8 lg:w-10 lg:h-10", agent.color)} />
                    </div>
                    <div className={cn("px-3 py-1 lg:px-4 lg:py-1.5 rounded-full text-[8px] lg:text-[9px] font-black uppercase tracking-widest border", agent.bg, agent.border, agent.color)}>
                      {agent.status}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-2xl lg:text-3xl font-black text-slate-900 tracking-tighter uppercase mb-2">{agent.name}</h4>
                    <p className="text-[9px] lg:text-[10px] font-black text-brand uppercase tracking-[0.4em] mb-4 lg:mb-6">{agent.role}</p>
                    <p className="text-base lg:text-lg text-slate-500 font-bold tracking-tight leading-relaxed">{agent.desc}</p>
                  </div>
                </div>

                <button 
                  onClick={() => onAction(agent.id)}
                  className="mt-8 lg:mt-12 w-full py-5 lg:py-6 bg-slate-50 text-slate-900 rounded-[20px] lg:rounded-[24px] font-black text-[10px] lg:text-[11px] uppercase tracking-[0.4em] flex items-center justify-center gap-3 group-hover:bg-slate-900 group-hover:text-white transition-all duration-500 shadow-sm"
                >
                  Deploy Agent <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5 group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mission Control Section */}
      <div className="bg-slate-900 p-10 lg:p-20 rounded-[40px] lg:rounded-[80px] relative overflow-hidden group shadow-2xl">
        <div className="absolute top-0 right-0 w-[400px] lg:w-[800px] h-[400px] lg:h-[800px] bg-brand/10 rounded-full blur-[100px] lg:blur-[150px] -z-0 group-hover:bg-brand/20 transition-all duration-1000" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-8 lg:space-y-10 text-center lg:text-left">
            <h2 className="text-4xl lg:text-6xl text-white font-black tracking-tighter uppercase leading-none">
              Mission <br />
              <span className="text-brand text-6xl lg:text-8xl">Control.</span>
            </h2>
            <p className="text-white/60 text-lg lg:text-xl font-bold tracking-tight leading-relaxed max-w-md mx-auto lg:mx-0">
              Your career trajectory is monitored 24/7 by our neural network.
            </p>
            <div className="flex items-center justify-center lg:justify-start gap-8 lg:gap-12">
              <div className="space-y-2">
                <div className="text-3xl lg:text-4xl font-black text-white tracking-tighter">12.4k</div>
                <div className="text-[9px] lg:text-[10px] font-black text-white/40 uppercase tracking-[0.4em]">Data Points</div>
              </div>
              <div className="w-px h-12 bg-white/10" />
              <div className="space-y-2">
                <div className="text-3xl lg:text-4xl font-black text-white tracking-tighter">98.2%</div>
                <div className="text-[9px] lg:text-[10px] font-black text-white/40 uppercase tracking-[0.4em]">Accuracy</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white/5 backdrop-blur-3xl p-8 lg:p-12 rounded-[40px] lg:rounded-[60px] border border-white/10 space-y-8 lg:space-y-10">
            <div className="flex items-center justify-between">
              <h3 className="text-lg lg:text-xl font-black text-white tracking-tighter uppercase">System Status</h3>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-[9px] lg:text-[10px] font-black text-emerald-500 uppercase tracking-widest">All Systems Go</span>
              </div>
            </div>
            <div className="space-y-4 lg:space-y-6">
              {[
                { label: "Neural Engine", status: "Active" },
                { label: "Placement Predictor", status: "Optimizing" },
                { label: "Interview Simulator", status: "Ready" }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 lg:p-6 bg-white/5 rounded-2xl lg:rounded-3xl border border-white/5">
                  <span className="text-[10px] lg:text-[11px] font-black text-white/60 uppercase tracking-widest">{item.label}</span>
                  <span className="text-[10px] lg:text-[11px] font-black text-brand uppercase tracking-widest">{item.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
