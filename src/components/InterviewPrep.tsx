import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  UserCircle, 
  ListChecks, 
  ChevronRight, 
  ChevronLeft,
  CheckCircle2,
  BookOpen,
  MessageSquare,
  ShieldCheck,
  GraduationCap,
  Loader2,
  FileText,
  Target,
  Lightbulb,
  ArrowLeft
} from 'lucide-react';
import { cn } from '../lib/utils';
import { GoogleGenAI } from "@google/genai";
import Markdown from 'react-markdown';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY is missing. Please ensure it is set in your environment variables.");
}
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY || '' });

const steps = [
  { id: 1, title: 'Company & Role', icon: Building2 },
  { id: 2, title: 'Interview Round', icon: UserCircle },
  { id: 3, title: 'Readiness Check', icon: ListChecks }
];

const topics = [
  { id: 'technical', title: 'Technical', desc: 'DSA, OS, DBMS, System Design', icon: BookOpen, color: 'text-[#F37021]', bg: 'bg-orange-50' },
  { id: 'hr', title: 'HR', desc: 'Behavioral, Strengths, Weaknesses', icon: UserCircle, color: 'text-purple-600', bg: 'bg-purple-50' },
  { id: 'behavioral', title: 'Behavioral', desc: 'Situation-based, STAR method', icon: MessageSquare, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { id: 'case', title: 'Case Study', desc: 'Problem solving, Logical reasoning', icon: ShieldCheck, color: 'text-amber-600', bg: 'bg-amber-50' }
];

export default function InterviewPrep() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    round: '',
    topics: [] as string[]
  });
  const [isGenerating, setIsLoading] = useState(false);
  const [prepGuide, setPrepGuide] = useState<string | null>(null);

  const handleNext = () => setStep(prev => Math.min(prev + 1, 3));
  const handleBack = () => setStep(prev => Math.max(prev - 1, 1));

  const generatePrepGuide = async () => {
    setIsLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Generate a comprehensive interview preparation guide for:
Company: ${formData.company}
Role: ${formData.role}
Round: ${formData.round}
Focus Topics: ${formData.topics.join(', ')}

Include:
1. Company-specific interview patterns (if known, else general industry patterns).
2. Top 5 technical questions for this role/round.
3. 3 Behavioral questions using the STAR method.
4. Tips for success in this specific round.
5. Recommended resources.`,
        config: {
          systemInstruction: "You are an expert placement coordinator at Lovely Professional University. Provide a professional, encouraging, and highly detailed guide in Markdown format."
        }
      });

      setPrepGuide(response.text || "Failed to generate guide. Please try again.");
    } catch (error) {
      console.error("Error generating guide:", error);
      setPrepGuide("An error occurred while generating your guide. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (prepGuide) {
    return (
      <div className="max-w-4xl mx-auto space-y-8">
        <button 
          onClick={() => setPrepGuide(null)}
          className="flex items-center gap-3 text-slate-500 hover:text-brand font-black uppercase tracking-widest text-[10px] transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Setup
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-12 rounded-[50px] border border-slate-100 shadow-2xl relative overflow-hidden"
        >
          <div className="flex items-center gap-6 mb-12">
            <div className="w-16 h-16 rounded-2xl bg-slate-900 flex items-center justify-center shadow-xl">
              <FileText className="w-8 h-8 text-brand" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Your Personalized Prep Guide</h2>
              <p className="text-slate-400 font-black uppercase tracking-widest text-[10px] mt-1">Tailored for {formData.company} • {formData.role}</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none prose-headings:font-black prose-p:font-medium prose-p:text-lg prose-li:font-medium">
            <Markdown>{prepGuide}</Markdown>
          </div>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-8 rounded-[32px] bg-slate-50 border border-slate-100 flex items-start gap-6">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shrink-0 shadow-sm">
                <Target className="w-6 h-6 text-emerald-500" />
              </div>
              <div>
                <div className="text-lg font-black text-slate-900 mb-1 uppercase">Ready to Practice?</div>
                <p className="text-sm text-slate-500 font-bold">Try a mock interview session based on this guide.</p>
              </div>
            </div>
            <div className="p-8 rounded-[32px] bg-slate-50 border border-slate-100 flex items-start gap-6">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shrink-0 shadow-sm">
                <Lightbulb className="w-6 h-6 text-amber-500" />
              </div>
              <div>
                <div className="text-lg font-black text-slate-900 mb-1 uppercase">Pro Tip</div>
                <p className="text-sm text-slate-500 font-bold">Research the company's recent news and projects.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <div className="flex flex-col items-center text-center space-y-6">
        <div className="w-20 h-20 bg-slate-900 rounded-3xl flex items-center justify-center shadow-2xl p-3">
          <GraduationCap className="w-12 h-12 text-brand" />
        </div>
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight uppercase">Interview Preparation</h1>
          <p className="text-slate-400 font-black uppercase tracking-widest text-[10px] mt-2">Get ready for your dream company with AI-powered prep</p>
        </div>
      </div>

      {/* Progress Stepper */}
      <div className="flex items-center justify-center gap-8">
        {steps.map((s, i) => (
          <React.Fragment key={s.id}>
            <div className="flex flex-col items-center gap-3">
              <div className={cn(
                "w-14 h-14 rounded-2xl flex items-center justify-center font-black text-lg transition-all duration-500 shadow-xl",
                step >= s.id ? "bg-slate-900 text-white" : "bg-white border border-slate-100 text-slate-400"
              )}>
                {step > s.id ? <CheckCircle2 className="w-8 h-8 text-brand" /> : s.id}
              </div>
              <span className={cn("text-[10px] font-black uppercase tracking-[0.2em]", step >= s.id ? "text-slate-900" : "text-slate-400")}>
                {s.title}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={cn("w-20 h-1 rounded-full mb-8", step > s.id ? "bg-brand" : "bg-slate-100")} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Form Content */}
      <div className="bg-white p-12 rounded-[40px] border border-slate-100 shadow-2xl min-h-[500px] flex flex-col relative overflow-hidden">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-10 flex-1"
            >
              <div className="space-y-6">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Target Company</label>
                <input 
                  type="text" 
                  placeholder="e.g. Google, TCS, Microsoft" 
                  className="w-full px-8 py-5 bg-slate-50 border border-slate-100 rounded-3xl text-lg font-bold text-slate-900 focus:ring-4 focus:ring-orange-50 outline-none transition-all placeholder:text-slate-300 shadow-inner"
                  value={formData.company}
                  onChange={e => setFormData({...formData, company: e.target.value})}
                />
              </div>
              <div className="space-y-6">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Target Role</label>
                <input 
                  type="text" 
                  placeholder="e.g. Software Engineer, Data Analyst" 
                  className="w-full px-8 py-5 bg-slate-50 border border-slate-100 rounded-3xl text-lg font-bold text-slate-900 focus:ring-4 focus:ring-orange-50 outline-none transition-all placeholder:text-slate-300 shadow-inner"
                  value={formData.role}
                  onChange={e => setFormData({...formData, role: e.target.value})}
                />
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8 flex-1"
            >
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Interview Round</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {['Technical Round 1', 'Technical Round 2', 'HR Round', 'Managerial Round'].map((round) => (
                  <button
                    key={round}
                    onClick={() => setFormData({...formData, round})}
                    className={cn(
                      "p-8 rounded-[32px] border text-left transition-all duration-500 relative group overflow-hidden",
                      formData.round === round 
                        ? "bg-slate-900 border-slate-900 shadow-2xl shadow-slate-200" 
                        : "bg-white border-slate-100 hover:border-brand"
                    )}
                  >
                    <div className={cn("text-xl font-black tracking-tight mb-2 uppercase", formData.round === round ? "text-white" : "text-slate-900")}>{round}</div>
                    <div className={cn("text-xs font-bold", formData.round === round ? "text-brand" : "text-slate-400")}>Focus on core concepts</div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8 flex-1"
            >
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Focus Topics</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {topics.map((topic) => (
                  <button
                    key={topic.id}
                    onClick={() => {
                      const newTopics = formData.topics.includes(topic.id)
                        ? formData.topics.filter(t => t !== topic.id)
                        : [...formData.topics, topic.id];
                      setFormData({...formData, topics: newTopics});
                    }}
                    className={cn(
                      "p-8 rounded-[32px] border text-left transition-all duration-500 flex gap-6 group",
                      formData.topics.includes(topic.id)
                        ? "bg-slate-900 border-slate-900 shadow-2xl shadow-slate-200" 
                        : "bg-white border-slate-100 hover:border-brand"
                    )}
                  >
                    <div className={cn(
                      "w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-inner transition-colors duration-500", 
                      formData.topics.includes(topic.id) ? "bg-white/20" : topic.bg
                    )}>
                      <topic.icon className={cn("w-7 h-7", formData.topics.includes(topic.id) ? "text-white" : topic.color)} />
                    </div>
                    <div>
                      <div className={cn("text-xl font-black tracking-tight mb-1 uppercase", formData.topics.includes(topic.id) ? "text-white" : "text-slate-900")}>{topic.title}</div>
                      <div className={cn("text-xs font-bold", formData.topics.includes(topic.id) ? "text-brand" : "text-slate-400")}>{topic.desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-16 pt-10 border-t border-slate-50">
          <button
            onClick={handleBack}
            disabled={step === 1 || isGenerating}
            className="flex items-center gap-3 px-8 py-4 text-sm font-black text-slate-400 hover:text-brand disabled:opacity-30 transition-all uppercase tracking-widest"
          >
            <ChevronLeft className="w-6 h-6" />
            Back
          </button>
          <button
            onClick={step === 3 ? generatePrepGuide : handleNext}
            disabled={isGenerating || (step === 1 && (!formData.company || !formData.role)) || (step === 2 && !formData.round) || (step === 3 && formData.topics.length === 0)}
            className="flex items-center gap-3 px-10 py-5 bg-slate-900 text-white rounded-3xl font-black text-base hover:bg-brand transition-all shadow-2xl shadow-slate-200 group disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                Generating Guide...
              </>
            ) : (
              <>
                {step === 3 ? 'Generate Guide' : 'Next Step'}
                <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
