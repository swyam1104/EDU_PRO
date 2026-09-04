import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { 
  FileText, 
  Sparkles, 
  Copy, 
  Download, 
  Loader2, 
  CheckCircle2,
  BookOpen,
  Layout,
  Type,
  GraduationCap
} from 'lucide-react';
import { cn } from '../lib/utils';
import Markdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const formats = [
  { id: 'summary', title: 'Quick Summary', icon: Layout, desc: 'Concise overview for last-minute revision.' },
  { id: 'detailed', title: 'Detailed Notes', icon: BookOpen, desc: 'Comprehensive deep-dive with interview focus.' },
  { id: 'bullet', title: 'Bullet Points', icon: Type, desc: 'Key takeaways and recurring patterns.' }
];

const placementTemplates = [
  "TCS NQT Coding Patterns",
  "Operating Systems for Interviews",
  "DBMS Normalization & SQL Queries",
  "SDLC & Agile Methodologies",
  "Computer Networks (OSI Model)",
  "Top 50 DSA Interview Questions"
];

export default function NotesGenerator() {
  const [topic, setTopic] = useState('');
  const [format, setFormat] = useState('detailed');
  const [isGenerating, setIsGenerating] = useState(false);
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const generateNotes = async (customTopic?: string) => {
    const targetTopic = customTopic || topic;
    if (!targetTopic.trim()) return;
    
    setIsGenerating(true);
    setTopic(targetTopic);
    
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Generate ${format} for the topic: "${targetTopic}". 
        
        CONTEXT:
        - Target Audience: B.Tech CSE students at Lovely Professional University (LPU).
        - Purpose: Placement preparation for Tier-1 and Tier-2 companies (TCS, Cognizant, Google, Microsoft).
        
        REQUIREMENTS:
        - Use professional, high-impact markdown formatting.
        - Include a "Placement Significance" section.
        - Include "Recurring Interview Questions" section.
        - Use bold highlights for key technical terms.
        - Include code snippets or pseudo-code where applicable.
        - Add a "Pro-Tip" section for LPU specific placement drives.`,
        config: {
          systemInstruction: "You are Scribe AI, a professional content architect specializing in technical education and placement strategy. Your goal is to provide high-quality, well-structured, and visually appealing study notes in markdown format. Use headers, lists, blockquotes, and code blocks effectively.",
        }
      });

      setNotes(response.text || "Failed to generate notes.");
    } catch (error) {
      console.error("Notes generation error:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(notes);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <div className="flex flex-col items-center text-center space-y-6">
        <div className="w-20 h-20 bg-slate-900 rounded-3xl flex items-center justify-center shadow-2xl p-3 relative group">
          <div className="absolute inset-0 bg-emerald-400/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <FileText className="w-12 h-12 text-emerald-500 relative z-10" />
        </div>
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight uppercase">Scribe AI</h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mt-2">Your Personalized Content Architect</p>
        </div>
        <p className="max-w-2xl mx-auto text-lg text-slate-500 font-bold leading-relaxed tracking-tight">
          "I've indexed the entire LPU CSE curriculum. Give me a topic, and I'll synthesize comprehensive, interview-ready notes for you."
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Input Panel */}
        <div className="space-y-8">
          <div className="glass p-8 rounded-[40px] border border-white/40 shadow-2xl space-y-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-400/5 rounded-full blur-3xl -z-10" />
            
            <div className="space-y-6">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Target Topic</label>
              <div className="relative group">
                <FileText className="absolute left-5 top-5 w-6 h-6 text-slate-300 group-focus-within:text-[#F37021] transition-colors" />
                <textarea 
                  placeholder="e.g. Memory Management in OS, Dijkstra's Algorithm, Normalization in DBMS" 
                  value={topic}
                  onChange={e => setTopic(e.target.value)}
                  className="w-full h-40 pl-16 pr-8 py-5 glass border border-white/40 rounded-3xl text-base font-bold text-slate-900 focus:ring-4 focus:ring-orange-100 outline-none transition-all resize-none shadow-inner placeholder:text-slate-300"
                />
              </div>
            </div>

            <div className="space-y-6">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Select Format</label>
              <div className="grid grid-cols-1 gap-3">
                {formats.map(f => (
                  <button
                    key={f.id}
                    onClick={() => setFormat(f.id)}
                    className={cn(
                      "flex items-center gap-4 p-5 rounded-2xl border text-left transition-all duration-300 group relative overflow-hidden",
                      format === f.id 
                        ? "bg-slate-900 border-slate-900 shadow-2xl shadow-slate-200" 
                        : "glass border-white/40 text-slate-600 hover:border-slate-900"
                    )}
                  >
                    <f.icon className={cn("w-6 h-6", format === f.id ? "text-brand" : "text-slate-400")} />
                    <div className="flex flex-col">
                      <span className={cn("text-[10px] font-black uppercase tracking-widest", format === f.id ? "text-white" : "text-slate-900")}>{f.title}</span>
                      <span className={cn("text-[9px] font-bold mt-1", format === f.id ? "text-white/60" : "text-slate-400")}>{f.desc}</span>
                    </div>
                    {format === f.id && (
                      <motion.div layoutId="activeFormat" className="absolute inset-0 bg-white/5 -z-10" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => generateNotes()}
              disabled={!topic.trim() || isGenerating}
              className="w-full py-5 bg-slate-900 text-white rounded-3xl font-black text-base hover:bg-brand transition-all shadow-2xl shadow-slate-200 flex items-center justify-center gap-3 group"
            >
              {isGenerating ? <Loader2 className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6 group-hover:scale-110 transition-transform" />}
              Generate Notes
            </button>

            <div className="space-y-6 pt-6 border-t border-white/20">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Placement Templates</label>
              <div className="flex flex-wrap gap-2">
                {placementTemplates.map((t, i) => (
                  <button
                    key={i}
                    onClick={() => generateNotes(t)}
                    disabled={isGenerating}
                    className="px-3 py-2 bg-white/50 border border-white/40 rounded-xl text-[9px] font-black uppercase tracking-widest text-slate-600 hover:bg-brand hover:text-white transition-all"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Output Panel */}
        <div className="lg:col-span-2">
          <div className="glass rounded-[40px] border border-white/40 shadow-2xl h-[700px] flex flex-col overflow-hidden relative">
            <div className="absolute inset-0 bg-mesh/20 -z-10" />
            
            <div className="p-8 border-b border-white/20 flex items-center justify-between bg-white/30 backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#F37021] flex items-center justify-center shadow-xl shadow-orange-200">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <span className="text-lg font-black text-slate-900 tracking-tight">Generated Notes</span>
              </div>
              {notes && (
                <div className="flex items-center gap-3">
                  <button 
                    onClick={copyToClipboard}
                    className="px-5 py-2.5 glass border border-white/40 text-slate-500 hover:text-[#F37021] hover:bg-white rounded-full transition-all flex items-center gap-2 shadow-sm"
                  >
                    {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                    <span className="text-[10px] font-black uppercase tracking-widest">{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                  <button className="px-5 py-2.5 glass border border-white/40 text-slate-500 hover:text-[#F37021] hover:bg-white rounded-full transition-all flex items-center gap-2 shadow-sm">
                    <Download className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-widest">PDF</span>
                  </button>
                </div>
              )}
            </div>

            <div className="flex-1 overflow-y-auto p-12">
              <AnimatePresence mode="wait">
                {!notes && !isGenerating ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center space-y-6"
                  >
                    <div className="w-24 h-24 glass border border-white/40 rounded-[32px] flex items-center justify-center shadow-inner">
                      <Sparkles className="w-12 h-12 text-blue-200" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-black text-slate-900 tracking-tight">Ready to Generate</h4>
                      <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-2">Enter a topic and click generate to see the magic</p>
                    </div>
                  </motion.div>
                ) : isGenerating ? (
                  <div className="h-full flex flex-col items-center justify-center space-y-6">
                    <div className="relative">
                      <Loader2 className="w-16 h-16 text-[#F37021] animate-spin" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Sparkles className="w-6 h-6 text-orange-400 animate-pulse" />
                      </div>
                    </div>
                    <p className="text-lg font-black text-slate-900 animate-pulse tracking-tight">AI is crafting your professional notes...</p>
                  </div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="prose prose-slate max-w-none 
                      prose-headings:text-slate-900 prose-headings:font-black prose-headings:tracking-tighter prose-headings:uppercase
                      prose-p:text-slate-600 prose-p:font-bold prose-p:leading-relaxed
                      prose-strong:text-brand prose-strong:font-black
                      prose-code:text-brand prose-code:bg-orange-50 prose-code:px-2 prose-code:py-0.5 prose-code:rounded-md prose-code:before:content-none prose-code:after:content-none
                      prose-pre:bg-slate-900 prose-pre:rounded-[24px] prose-pre:p-8 prose-pre:shadow-2xl
                      prose-li:text-slate-600 prose-li:font-bold
                      prose-blockquote:border-l-4 prose-blockquote:border-brand prose-blockquote:bg-orange-50/50 prose-blockquote:p-6 prose-blockquote:rounded-r-2xl prose-blockquote:italic"
                  >
                    <Markdown>{notes}</Markdown>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
