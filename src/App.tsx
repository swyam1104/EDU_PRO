import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import PlacementMentor from './components/PlacementMentor';
import InterviewPrep from './components/InterviewPrep';
import MockInterview from './components/MockInterview';
import Assessments from './components/Assessments';
import Courses from './components/Courses';
import NotesGenerator from './components/NotesGenerator';
import ResumeBuilder from './components/ResumeBuilder';
import Certificates from './components/Certificates';
import ProgressTracker from './components/ProgressTracker';
import Astra from './components/Astra';
import Login from './components/Auth/Login';
import { useAuth } from './contexts/AuthContext';
import { logout } from './firebase';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  BookOpen, 
  MessageSquare, 
  Settings, 
  LogOut,
  GraduationCap,
  Bell,
  Search,
  Zap,
  FileText,
  Award,
  BarChart3,
  UserCircle,
  TrendingUp,
  Building2,
  X,
  Menu
} from 'lucide-react';
import { cn } from './lib/utils';
import { UserProfile } from './types';

export default function App() {
  const [isStarted, setIsStarted] = useState(false);
  const [activeTab, setActiveTab] = useState('hub');
  const { user: authUser, profile, loading, isAuthReady, logoutUser } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (!isStarted) {
    return <LandingPage onStart={() => setIsStarted(true)} />;
  }

  if (!isAuthReady || loading) {
    return (
      <div className="h-[100dvh] w-full flex items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-6">
          <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center shadow-2xl animate-pulse">
            <GraduationCap className="w-8 h-8 text-brand" />
          </div>
          <div className="text-[10px] font-black text-brand uppercase tracking-[0.5em] animate-pulse">Initializing Squad...</div>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 5 }}
            className="text-[10px] text-slate-400 font-bold max-w-[250px] text-center mt-4 uppercase tracking-widest leading-relaxed"
          >
            Taking too long? <br />
            Ensure third-party cookies are enabled <br />
            or <button onClick={() => window.location.reload()} className="text-brand underline">refresh the page</button>.
          </motion.p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return <Login />;
  }

  const user = profile;

  const agents = [
    { id: 'hub', label: 'Agent Hub', icon: LayoutDashboard, color: 'text-brand' },
    { id: 'chat', label: 'Placement Mentor', icon: MessageSquare, color: 'text-orange-500' },
    { id: 'prep', label: 'Prep Agent', icon: Building2, color: 'text-blue-600' },
    { id: 'mentor', label: 'Mentor AI', icon: BookOpen, color: 'text-blue-500' },
    { id: 'echo', label: 'Echo Coach', icon: Zap, color: 'text-purple-500' },
    { id: 'scribe', label: 'Scribe AI', icon: FileText, color: 'text-emerald-500' },
    { id: 'forge', label: 'Forge Builder', icon: LayoutDashboard, color: 'text-amber-500' },
    { id: 'validator', label: 'Validator', icon: Award, color: 'text-rose-500' },
    { id: 'astra', label: 'Astra', icon: TrendingUp, color: 'text-indigo-500' },
  ];

  return (
    <div className="flex h-[100dvh] bg-white overflow-hidden selection:bg-orange-100 selection:text-orange-900">
      {/* Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 w-80 bg-slate-50 border-r border-slate-100 flex flex-col shrink-0 z-50 transition-transform duration-500 lg:relative lg:translate-x-0",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-10 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center shadow-xl p-2">
              <GraduationCap className="w-7 h-7 text-brand" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tighter text-slate-900 block leading-none uppercase">EduPro</span>
              <span className="text-[9px] font-black text-brand uppercase tracking-[0.4em] leading-none mt-1.5 block">LPU Excellence</span>
            </div>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden p-2 text-slate-400 hover:text-brand"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 p-6 space-y-2 overflow-y-auto custom-scrollbar">
          {agents.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsSidebarOpen(false);
              }}
              className={cn(
                "w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 group relative overflow-hidden",
                activeTab === item.id 
                  ? "bg-slate-900 text-white shadow-2xl shadow-slate-200" 
                  : "text-slate-400 hover:bg-white hover:text-slate-900 hover:shadow-xl"
              )}
            >
              <item.icon className={cn("w-5 h-5 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6", activeTab === item.id ? item.color : "text-slate-400 group-hover:text-brand")} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-8 border-t border-slate-100">
          <button 
            onClick={async () => {
              await logoutUser();
              setIsStarted(false);
            }}
            className="w-full flex items-center gap-4 px-6 py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:bg-red-50 hover:text-red-600 transition-all duration-500 group"
          >
            <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Header */}
        <header className="h-20 lg:h-28 bg-white/80 backdrop-blur-xl border-b border-slate-50 flex items-center justify-between px-6 lg:px-12 shrink-0 z-10">
          <div className="flex items-center gap-4 lg:gap-6 w-full max-w-xl">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-3 bg-slate-50 border border-slate-100 rounded-xl text-slate-900"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-6 bg-slate-50 border border-slate-100 px-4 lg:px-8 py-3 lg:py-4 rounded-2xl w-full focus-within:bg-white focus-within:shadow-2xl transition-all duration-500 group">
              <Search className="w-5 h-5 text-slate-400 group-focus-within:text-brand transition-colors" />
              <input 
                type="text" 
                placeholder="SEARCH..." 
                className="bg-transparent border-none text-[10px] font-black uppercase tracking-[0.2em] outline-none w-full placeholder:text-slate-400"
              />
            </div>
          </div>
          <div className="flex items-center gap-4 lg:gap-10">
            <button className="w-12 h-12 lg:w-14 lg:h-14 flex items-center justify-center text-slate-400 hover:text-brand hover:bg-slate-50 rounded-2xl transition-all relative border border-slate-50 shadow-sm group">
              <Bell className="w-5 h-5 lg:w-6 lg:h-6 group-hover:scale-110 transition-transform" />
              <span className="absolute top-3 right-3 lg:top-4 lg:right-4 w-2.5 h-2.5 bg-red-500 rounded-full border-4 border-white animate-pulse" />
            </button>
            <div className="hidden sm:block h-12 w-px bg-slate-100" />
            <div className="flex items-center gap-4 lg:gap-6">
              <div className="text-right hidden md:block">
                <div className="text-sm lg:text-base font-black text-slate-900 tracking-tight uppercase leading-none">{user.name}</div>
                <div className="text-[9px] lg:text-[10px] font-black text-brand uppercase tracking-[0.3em] mt-2">REG ID: {user.registrationId}</div>
              </div>
              <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-2xl border border-slate-100 overflow-hidden shadow-2xl p-1 group cursor-pointer">
                <img 
                  src={authUser?.photoURL || "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=150&h=150&auto=format&fit=crop"} 
                  alt="avatar" 
                  className="w-full h-full rounded-xl object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-110 group-hover:scale-100"
                  referrerPolicy="no-referrer" 
                />
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className={cn(
          "flex-1 relative bg-white",
          activeTab === 'chat' ? "overflow-hidden" : "overflow-y-auto p-6 lg:p-12 custom-scrollbar"
        )}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              {activeTab === 'hub' && <Dashboard user={user} onAction={setActiveTab} />}
              {activeTab === 'chat' && <PlacementMentor user={user} />}
              {activeTab === 'prep' && <InterviewPrep />}
              {activeTab === 'mentor' && <Courses />}
              {activeTab === 'echo' && <MockInterview />}
              {activeTab === 'scribe' && <NotesGenerator />}
              {activeTab === 'forge' && <ResumeBuilder />}
              {activeTab === 'validator' && <Certificates user={user} />}
              {activeTab === 'astra' && <Astra />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}


