import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Target, 
  Zap, 
  GraduationCap, 
  Briefcase, 
  LineChart,
  ChevronRight,
  Star,
  CheckCircle2,
  Menu,
  X
} from 'lucide-react';
import { cn } from '../lib/utils';

const features = [
  {
    title: "AI Course Generator",
    description: "Get personalized learning paths tailored to your specific goals and current skill level.",
    icon: BookOpen,
    color: "text-[#F37021]",
    bg: "bg-orange-50"
  },
  {
    title: "Career Roadmap",
    description: "Visualize your journey from student to professional with clear milestones and requirements.",
    icon: Target,
    color: "text-purple-600",
    bg: "bg-purple-50"
  },
  {
    title: "Smart Exam Prep",
    description: "AI-driven practice tests and study materials that focus on your weak areas.",
    icon: Zap,
    color: "text-amber-600",
    bg: "bg-amber-50"
  },
  {
    title: "Placement Support",
    description: "Direct guidance on resume building, interview techniques, and company-specific prep.",
    icon: Briefcase,
    color: "text-emerald-600",
    bg: "bg-emerald-50"
  }
];

const stats = [];

export default function LandingPage({ onStart }: { onStart: () => void }) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-orange-100 selection:text-orange-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between h-20 lg:h-24 items-center">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-slate-900 rounded-xl lg:rounded-2xl flex items-center justify-center shadow-xl p-2">
                <GraduationCap className="w-6 h-6 lg:w-7 lg:h-7 text-brand" />
              </div>
              <div>
                <span className="text-xl lg:text-2xl font-black tracking-tighter text-slate-900 block leading-none uppercase">EduPro</span>
                <span className="text-[8px] lg:text-[9px] font-black text-brand uppercase tracking-[0.4em] leading-none mt-1.5 block">LPU Excellence</span>
              </div>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-slate-900"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <div className="hidden md:flex items-center gap-16">
              <a href="#features" className="text-[10px] font-black text-slate-400 hover:text-brand transition-all uppercase tracking-[0.4em]">Curriculum</a>
              <a href="#how-it-works" className="text-[10px] font-black text-slate-400 hover:text-brand transition-all uppercase tracking-[0.4em]">Roadmap</a>
              <button 
                onClick={onStart}
                className="bg-slate-900 text-white px-10 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-brand transition-all shadow-2xl shadow-slate-200 hover:shadow-orange-200 hover:scale-105 active:scale-95"
              >
                Launch Platform
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
            >
              <div className="px-6 py-8 space-y-6">
                <a 
                  href="#features" 
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-[10px] font-black text-slate-900 uppercase tracking-[0.4em]"
                >
                  Curriculum
                </a>
                <a 
                  href="#how-it-works" 
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-[10px] font-black text-slate-900 uppercase tracking-[0.4em]"
                >
                  Roadmap
                </a>
                <button 
                  onClick={() => {
                    setIsMenuOpen(false);
                    onStart();
                  }}
                  className="w-full bg-slate-900 text-white py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em]"
                >
                  Launch Platform
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section - Split Layout Style */}
      <section className="pt-32 lg:pt-48 pb-20 lg:pb-32 px-6 lg:px-12 relative overflow-hidden min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-24 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8 lg:space-y-12 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-3 px-5 lg:px-6 py-2 rounded-full bg-orange-50 text-brand text-[9px] lg:text-[10px] font-black shadow-sm uppercase tracking-[0.4em] border border-orange-100">
              <Star className="w-3 h-3 lg:w-3.5 lg:h-3.5 fill-brand" />
              The Gold Standard for LPU CSE
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-9xl font-black tracking-tighter text-slate-900 leading-[0.85] uppercase">
              Master <br />
              <span className="text-brand">
                The Future
              </span>
            </h1>
            <p className="max-w-xl mx-auto lg:mx-0 text-lg lg:text-xl text-slate-500 leading-relaxed font-bold tracking-tight">
              A professional-grade AI ecosystem designed exclusively for Lovely Professional University students. Personalized roadmaps, industry-grade prep, and verified placement support.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 lg:gap-8 pt-4">
              <button 
                onClick={onStart}
                className="w-full sm:w-auto px-10 lg:px-16 py-5 lg:py-6 bg-slate-900 text-white rounded-[24px] lg:rounded-[32px] font-black text-lg lg:text-xl uppercase tracking-widest hover:bg-brand transition-all shadow-2xl hover:scale-105 active:scale-95 flex items-center justify-center gap-4 group"
              >
                Get Started
                <ChevronRight className="w-6 h-6 lg:w-7 lg:h-7 group-hover:translate-x-2 transition-transform" />
              </button>
              <button className="w-full sm:w-auto px-10 lg:px-16 py-5 lg:py-6 bg-white text-slate-900 border border-slate-200 rounded-[24px] lg:rounded-[32px] font-black text-lg lg:text-xl uppercase tracking-widest hover:bg-slate-50 transition-all hover:scale-105 active:scale-95">
                Watch Demo
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:block"
          >
            <div className="aspect-[4/5] bg-slate-50 rounded-[80px] overflow-hidden shadow-2xl border border-slate-100 p-8">
              <div className="w-full h-full rounded-[60px] overflow-hidden relative group">
                <img 
                  src="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1000&auto=format&fit=crop" 
                  alt="Students Collaborating" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-12 left-12 right-12">
                  <div className="bg-white/10 backdrop-blur-3xl p-10 rounded-[40px] border border-white/10">
                    <div className="text-white font-black text-3xl tracking-tighter uppercase mb-2">Placement Ready</div>
                    <div className="text-white/40 text-[10px] font-black uppercase tracking-[0.5em]">Verified by EduPro AI</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-12 -right-12 bg-white p-10 rounded-[40px] shadow-2xl border border-slate-50"
            >
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center">
                  <CheckCircle2 className="text-emerald-500 w-10 h-10" />
                </div>
                <div>
                  <div className="text-2xl font-black text-slate-900 tracking-tight uppercase">Dream Offer</div>
                  <div className="text-[10px] text-slate-400 font-black uppercase tracking-[0.3em]">LPU CSE Student</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50 -z-10 hidden lg:block" />
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand/5 rounded-full blur-[120px] -z-10 animate-pulse" />
        
        {/* Faded LPU Logo */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] lg:w-[800px] h-[300px] lg:h-[800px] opacity-[0.08] pointer-events-none -z-10 select-none">
          <img 
            src="https://storage.googleapis.com/static.antigravity.dev/ais/67f5e714644026002c918349/lpu-logo.png" 
            alt="LPU Logo" 
            className="w-full h-full object-contain grayscale"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* Features Grid - Editorial Style */}
      <section id="features" className="py-48 px-8 lg:px-12 bg-slate-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-24 items-end mb-32">
            <div className="space-y-8">
              <div className="text-brand font-black text-[11px] uppercase tracking-[0.5em]">The Ecosystem</div>
              <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.85] uppercase">Built for <br />CSE Excellence</h2>
            </div>
            <p className="text-white/50 text-xl font-bold tracking-tight leading-relaxed max-w-md">
              A comprehensive suite of professional tools designed to accelerate your journey from campus to corporate.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white/5 p-12 rounded-[48px] border border-white/10 hover:bg-white/10 transition-all duration-500 group"
              >
                <div className="w-20 h-20 rounded-3xl bg-white/10 flex items-center justify-center mb-12 group-hover:rotate-6 transition-transform">
                  <feature.icon className="w-10 h-10 text-brand" />
                </div>
                <h3 className="text-3xl font-black mb-6 tracking-tight leading-tight uppercase">{feature.title}</h3>
                <p className="text-white/40 text-lg leading-relaxed font-bold tracking-tight">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section id="how-it-works" className="py-48 px-8 lg:px-12 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-32 space-y-8">
            <div className="text-brand font-black text-[11px] uppercase tracking-[0.5em]">The Roadmap</div>
            <h2 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter uppercase leading-none">Your Path to <br />The Top</h2>
          </div>

          <div className="grid lg:grid-cols-4 gap-12">
            {[
              { title: "Assessment", desc: "Deep analysis of your technical proficiency." },
              { title: "Curation", desc: "Courses aligned with industry requirements." },
              { title: "Simulation", desc: "Realistic interviews with AI feedback." },
              { title: "Placement", desc: "Verified profiles shared with hiring partners." }
            ].map((step, i) => (
              <div key={i} className="relative group">
                <div className="text-[120px] font-black text-slate-50 leading-none absolute -top-16 -left-4 -z-10 group-hover:text-orange-50 transition-colors">0{i + 1}</div>
                <div className="pt-12 space-y-6">
                  <h4 className="text-2xl font-black text-slate-900 uppercase tracking-tight">{step.title}</h4>
                  <p className="text-slate-500 text-lg font-bold tracking-tight leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-32 px-8 lg:px-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start gap-24">
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center p-2">
                  <GraduationCap className="w-7 h-7 text-brand" />
                </div>
                <span className="text-2xl font-black tracking-tighter text-slate-900 uppercase">EduPro</span>
              </div>
              <p className="text-slate-400 font-bold max-w-xs text-lg tracking-tight">The ultimate placement ecosystem for LPU CSE students.</p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-24">
              <div className="space-y-8">
                <div className="text-[10px] font-black text-slate-900 uppercase tracking-[0.4em]">Platform</div>
                <div className="flex flex-col gap-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
                  <a href="#" className="hover:text-brand transition-all">Curriculum</a>
                  <a href="#" className="hover:text-brand transition-all">Roadmap</a>
                  <a href="#" className="hover:text-brand transition-all">Mentors</a>
                </div>
              </div>
              <div className="space-y-8">
                <div className="text-[10px] font-black text-slate-900 uppercase tracking-[0.4em]">Legal</div>
                <div className="flex flex-col gap-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
                  <a href="#" className="hover:text-brand transition-all">Privacy</a>
                  <a href="#" className="hover:text-brand transition-all">Terms</a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-32 pt-12 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
              © 2026 EduPro AI. Lovely Professional University.
            </div>
            <div className="flex gap-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
              <a href="#" className="hover:text-brand transition-all">Twitter</a>
              <a href="#" className="hover:text-brand transition-all">LinkedIn</a>
              <a href="#" className="hover:text-brand transition-all">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
