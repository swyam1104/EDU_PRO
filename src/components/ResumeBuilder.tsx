import React, { useState } from 'react';
import { 
  User, 
  Briefcase, 
  GraduationCap, 
  Code, 
  Plus, 
  Trash2, 
  Download, 
  Sparkles,
  Loader2,
  CheckCircle2,
  Layout
} from 'lucide-react';
import { cn } from '../lib/utils';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from 'motion/react';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY is missing. Please ensure it is set in your environment variables.");
}
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY || '' });

export default function ResumeBuilder() {
  const [activeTab, setActiveTab] = useState('personal');
  const [isGenerating, setIsGenerating] = useState(false);
  const [resumeData, setResumeData] = useState({
    personal: { name: '', email: '', phone: '', location: '', objective: '' },
    education: [{ school: '', degree: '', year: '', grade: '' }],
    experience: [{ company: '', role: '', duration: '', desc: '' }],
    projects: [{ title: '', tech: '', desc: '' }],
    skills: [] as string[]
  });

  const generateObjective = async () => {
    setIsGenerating(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Generate a professional resume objective for a B.Tech CSE student interested in Software Engineering roles. Keep it under 50 words.`,
      });
      setResumeData({
        ...resumeData,
        personal: { ...resumeData.personal, objective: response.text || '' }
      });
    } catch (error) {
      console.error("Objective generation error:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const addField = (type: 'education' | 'experience' | 'projects') => {
    const newItem = type === 'education' 
      ? { school: '', degree: '', year: '', grade: '' }
      : type === 'experience'
      ? { company: '', role: '', duration: '', desc: '' }
      : { title: '', tech: '', desc: '' };
    setResumeData({ ...resumeData, [type]: [...resumeData[type], newItem] });
  };

  const removeField = (type: 'education' | 'experience' | 'projects', index: number) => {
    const newList = [...resumeData[type]];
    newList.splice(index, 1);
    setResumeData({ ...resumeData, [type]: newList });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto space-y-12">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 text-brand text-[10px] font-black uppercase tracking-[0.3em] border border-orange-100">
            <Layout className="w-3.5 h-3.5" />
            Forge Builder Active
          </div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase leading-none">Identity <br /><span className="text-brand">Architect</span></h1>
          <p className="text-slate-500 font-bold max-w-xl text-lg tracking-tight leading-relaxed">"I'm here to forge your professional identity. Let's build a resume that doesn't just pass ATS filters, but commands attention from top-tier recruiters."</p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={handlePrint}
            className="px-10 py-5 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-brand transition-all flex items-center gap-3 shadow-xl group"
          >
            <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            Export Professional PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Editor Panel */}
        <div className="space-y-8 print:hidden">
          <div className="bg-white rounded-[40px] border border-slate-100 shadow-2xl overflow-hidden relative">
            <div className="flex border-b border-slate-50 bg-slate-50/30">
              {[
                { id: 'personal', icon: User, label: 'Personal' },
                { id: 'education', icon: GraduationCap, label: 'Education' },
                { id: 'experience', icon: Briefcase, label: 'Experience' },
                { id: 'projects', icon: Code, label: 'Projects' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex-1 flex flex-col items-center justify-center gap-2 py-8 text-[10px] font-black uppercase tracking-[0.2em] transition-all relative overflow-hidden",
                    activeTab === tab.id 
                      ? "text-brand bg-white" 
                      : "text-slate-400 hover:text-slate-600 hover:bg-white/50"
                  )}
                >
                  <tab.icon className={cn("w-5 h-5", activeTab === tab.id ? "text-brand" : "text-slate-400")} />
                  <span className="hidden sm:inline">{tab.label}</span>
                  {activeTab === tab.id && (
                    <motion.div layoutId="activeResumeTab" className="absolute bottom-0 left-0 right-0 h-1 bg-brand" />
                  )}
                </button>
              ))}
            </div>

            <div className="p-12 space-y-10 min-h-[600px]">
              <AnimatePresence mode="wait">
                {activeTab === 'personal' && (
                  <motion.div 
                    key="personal" 
                    initial={{ opacity: 0, x: -10 }} 
                    animate={{ opacity: 1, x: 0 }} 
                    exit={{ opacity: 0, x: 10 }}
                    className="space-y-10"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                        <input 
                          type="text" 
                          placeholder="Manu U"
                          value={resumeData.personal.name}
                          onChange={e => setResumeData({...resumeData, personal: {...resumeData.personal, name: e.target.value}})}
                          className="w-full px-8 py-5 bg-slate-50 border border-slate-100 rounded-2xl text-base font-bold text-slate-900 focus:ring-4 focus:ring-orange-50 focus:bg-white outline-none transition-all placeholder:text-slate-300"
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                        <input 
                          type="email" 
                          placeholder="john@example.com"
                          value={resumeData.personal.email}
                          onChange={e => setResumeData({...resumeData, personal: {...resumeData.personal, email: e.target.value}})}
                          className="w-full px-8 py-5 bg-slate-50 border border-slate-100 rounded-2xl text-base font-bold text-slate-900 focus:ring-4 focus:ring-orange-50 focus:bg-white outline-none transition-all placeholder:text-slate-300"
                        />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center px-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Professional Objective</label>
                        <button 
                          onClick={generateObjective}
                          disabled={isGenerating}
                          className="px-5 py-2 bg-orange-50 text-[10px] font-black text-brand flex items-center gap-2 hover:bg-brand hover:text-white transition-all rounded-full border border-orange-100"
                        >
                          {isGenerating ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                          AI ENHANCE
                        </button>
                      </div>
                      <textarea 
                        placeholder="Briefly describe your career goals and key strengths..."
                        value={resumeData.personal.objective}
                        onChange={e => setResumeData({...resumeData, personal: {...resumeData.personal, objective: e.target.value}})}
                        className="w-full h-48 px-8 py-6 bg-slate-50 border border-slate-100 rounded-[32px] text-base font-bold text-slate-900 focus:ring-4 focus:ring-orange-50 focus:bg-white outline-none resize-none transition-all leading-relaxed placeholder:text-slate-300"
                      />
                    </div>
                  </motion.div>
                )}

                {activeTab === 'education' && (
                  <motion.div 
                    key="education" 
                    initial={{ opacity: 0, x: -10 }} 
                    animate={{ opacity: 1, x: 0 }} 
                    exit={{ opacity: 0, x: 10 }}
                    className="space-y-8"
                  >
                    {resumeData.education.map((edu, i) => (
                      <div key={i} className="p-10 bg-slate-50/50 border border-slate-100 rounded-[40px] relative group hover:bg-white hover:shadow-xl transition-all duration-500">
                        <button onClick={() => removeField('education', i)} className="absolute top-8 right-8 p-3 bg-white text-slate-400 hover:text-red-500 rounded-xl transition-all shadow-sm border border-slate-100">
                          <Trash2 className="w-5 h-5" />
                        </button>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                          <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">University</label>
                            <input type="text" placeholder="Lovely Professional University" className="w-full px-8 py-5 bg-white border border-slate-100 rounded-2xl text-base font-bold text-slate-900 outline-none focus:ring-4 focus:ring-orange-50 transition-all placeholder:text-slate-300" />
                          </div>
                          <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Degree</label>
                            <input type="text" placeholder="B.Tech CSE" className="w-full px-8 py-5 bg-white border border-slate-100 rounded-2xl text-base font-bold text-slate-900 outline-none focus:ring-4 focus:ring-orange-50 transition-all placeholder:text-slate-300" />
                          </div>
                        </div>
                      </div>
                    ))}
                    <button onClick={() => addField('education')} className="w-full py-8 border-2 border-dashed border-slate-200 rounded-[40px] text-slate-400 hover:border-brand hover:text-brand hover:bg-orange-50/30 transition-all flex items-center justify-center gap-3 font-black text-[10px] uppercase tracking-[0.3em]">
                      <Plus className="w-5 h-5" /> Add Education Milestone
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Preview Panel */}
        <div className="bg-slate-900 p-12 rounded-[60px] shadow-2xl flex flex-col h-[900px] relative overflow-hidden border border-slate-800 print:p-0 print:bg-white print:h-auto print:static print:shadow-none print:border-none">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-brand print:hidden" />
          
          <div className="flex justify-between items-center mb-10 print:hidden">
            <div className="flex items-center gap-4 text-white">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center p-2 backdrop-blur-xl border border-white/10">
                <GraduationCap className="w-7 h-7 text-brand" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.4em] block text-white/40">Real-time</span>
                <span className="text-sm font-black uppercase tracking-widest text-white">Architect Preview</span>
              </div>
            </div>
          </div>

          <div id="resume-preview" className="flex-1 bg-white rounded-[40px] p-16 overflow-y-auto text-slate-900 shadow-2xl relative print:p-0 print:shadow-none print:rounded-none print:overflow-visible">
            <div className="text-center border-b-8 border-slate-900 pb-12 mb-12">
              <h1 className="text-6xl font-black uppercase tracking-tighter mb-4 leading-none">{resumeData.personal.name || 'Your Name'}</h1>
              <div className="flex justify-center items-center gap-8 text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">
                <span>{resumeData.personal.email || 'email@example.com'}</span>
                <div className="w-2 h-2 rounded-full bg-brand" />
                <span>{resumeData.personal.phone || '+91 0000000000'}</span>
              </div>
            </div>

            <div className="space-y-16">
              <section>
                <div className="flex items-center gap-6 mb-8">
                  <h3 className="text-sm font-black uppercase tracking-[0.4em] text-brand whitespace-nowrap">Professional Summary</h3>
                  <div className="flex-1 h-px bg-slate-100" />
                </div>
                <p className="text-lg font-bold leading-relaxed text-slate-600 text-justify tracking-tight">{resumeData.personal.objective || 'Your professional objective will appear here...'}</p>
              </section>

              <section>
                <div className="flex items-center gap-6 mb-8">
                  <h3 className="text-sm font-black uppercase tracking-[0.4em] text-brand whitespace-nowrap">Academic Background</h3>
                  <div className="flex-1 h-px bg-slate-100" />
                </div>
                <div className="space-y-8">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-2xl font-black tracking-tight text-slate-900 uppercase">Lovely Professional University</div>
                      <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-2">B.Tech Computer Science & Engineering</div>
                    </div>
                    <div className="text-[11px] font-black text-brand uppercase tracking-widest bg-orange-50 px-5 py-2 rounded-full border border-orange-100">2022 - 2026</div>
                  </div>
                </div>
              </section>

              <section>
                <div className="flex items-center gap-6 mb-8">
                  <h3 className="text-sm font-black uppercase tracking-[0.4em] text-brand whitespace-nowrap">Technical Arsenal</h3>
                  <div className="flex-1 h-px bg-slate-100" />
                </div>
                <div className="flex flex-wrap gap-4">
                  {['React', 'Node.js', 'Python', 'Java', 'SQL', 'AWS', 'Docker', 'Kubernetes'].map(skill => (
                    <span key={skill} className="px-6 py-3 bg-slate-50 border border-slate-100 text-[11px] font-black uppercase tracking-widest rounded-2xl text-slate-600 shadow-sm">{skill}</span>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
