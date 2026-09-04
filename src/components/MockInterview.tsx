import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mic, 
  MicOff, 
  Play, 
  RotateCcw, 
  ChevronRight, 
  CheckCircle2, 
  AlertCircle,
  TrendingUp,
  Award,
  Loader2,
  GraduationCap,
  Zap
} from 'lucide-react';
import { cn } from '../lib/utils';
import Markdown from 'react-markdown';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface Question {
  id: number;
  text: string;
}

interface Evaluation {
  score: number;
  strengths: string[];
  improvements: string[];
  feedback: string;
}

export default function MockInterview() {
  const [isStarted, setIsStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<string[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluation, setEvaluation] = useState<Evaluation | null>(null);
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(false);

  const startInterview = async () => {
    setIsLoadingQuestions(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: "Generate 5 common technical and HR interview questions for a B.Tech CSE student. Format as a simple list.",
        config: {
          systemInstruction: "You are an expert interviewer. Provide only the questions, one per line.",
        }
      });

      const qList = (response.text || "").split('\n').filter(q => q.trim()).map((q, i) => ({
        id: i + 1,
        text: q.replace(/^\d+\.\s*/, '').trim()
      }));

      setQuestions(qList);
      setIsStarted(true);
    } catch (error) {
      console.error("Error loading questions:", error);
    } finally {
      setIsLoadingQuestions(false);
    }
  };

  const handleNext = () => {
    setAnswers([...answers, currentAnswer]);
    setCurrentAnswer('');
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      evaluateInterview();
    }
  };

  const evaluateInterview = async () => {
    setIsEvaluating(true);
    try {
      const interviewData = questions.map((q, i) => `Q: ${q.text}\nA: ${answers[i] || currentAnswer}`).join('\n\n');
      
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Evaluate the following interview performance:\n\n${interviewData}`,
        config: {
          systemInstruction: "You are an expert interviewer. Provide a JSON response with: score (0-100), strengths (array of strings), improvements (array of strings), and feedback (markdown string).",
          responseMimeType: "application/json"
        }
      });

      const result = JSON.parse(response.text || "{}");
      setEvaluation(result);
    } catch (error) {
      console.error("Evaluation error:", error);
    } finally {
      setIsEvaluating(false);
    }
  };

  if (!isStarted) {
    return (
      <div className="max-w-4xl mx-auto text-center space-y-12 py-12">
        <div className="w-32 h-32 bg-slate-900 rounded-[40px] flex items-center justify-center mx-auto mb-10 shadow-2xl p-4 relative group">
          <div className="absolute inset-0 bg-brand/20 rounded-[40px] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <Zap className="w-16 h-16 text-brand relative z-10" />
        </div>
        <div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tight uppercase">Echo Coach</h1>
          <p className="text-slate-400 font-black uppercase tracking-widest text-[10px] mt-4">Your Personalized Interview Strategist</p>
        </div>
        <p className="max-w-2xl mx-auto text-xl text-slate-600 font-bold leading-relaxed tracking-tight">
          "I've analyzed thousands of successful LPU placements. Let's refine your narrative and sharpen your technical delivery. Ready to begin?"
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { title: "Real Questions", desc: "Industry standard sets", icon: Play },
            { title: "Voice/Text", desc: "Flexible interaction", icon: Mic },
            { title: "Instant Feedback", desc: "Detailed score card", icon: Award }
          ].map((feat, i) => (
            <div key={i} className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-xl group hover:border-brand transition-all duration-500">
              <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feat.icon className="w-5 h-5 text-brand" />
              </div>
              <div className="font-black text-slate-900 text-base mb-2 tracking-tight uppercase">{feat.title}</div>
              <div className="text-xs text-slate-500 font-bold">{feat.desc}</div>
            </div>
          ))}
        </div>
        <button
          onClick={startInterview}
          disabled={isLoadingQuestions}
          className="w-full sm:w-auto px-16 py-6 bg-slate-900 text-white rounded-3xl font-black text-xl hover:bg-brand transition-all shadow-2xl flex items-center justify-center gap-4 mx-auto group"
        >
          {isLoadingQuestions ? <Loader2 className="w-8 h-8 animate-spin" /> : <Play className="w-8 h-8 fill-brand group-hover:scale-110 transition-transform" />}
          Start Mock Interview
        </button>
      </div>
    );
  }

  if (evaluation) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-5xl mx-auto space-y-10"
      >
        <div className="text-center">
          <h2 className="text-4xl font-black text-slate-900 tracking-tight uppercase">Interview Results</h2>
          <p className="text-slate-400 font-black uppercase tracking-widest text-[10px] mt-2">Comprehensive performance analysis</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-2xl text-center flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-brand" />
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Overall Score</div>
            <div className="text-8xl font-black text-brand tracking-tighter">{evaluation.score}</div>
            <div className="text-xs font-black text-slate-900 mt-4 uppercase tracking-widest">Out of 100</div>
          </div>
          <div className="md:col-span-2 bg-white p-10 rounded-[40px] border border-slate-100 shadow-2xl space-y-10">
            <div>
              <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-3 tracking-tight uppercase">
                <TrendingUp className="w-6 h-6 text-emerald-500" />
                Key Strengths
              </h3>
              <div className="flex flex-wrap gap-3">
                {evaluation.strengths.map((s, i) => (
                  <span key={i} className="px-5 py-2 bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] font-black rounded-full uppercase tracking-widest">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-3 tracking-tight uppercase">
                <AlertCircle className="w-6 h-6 text-amber-500" />
                Areas for Improvement
              </h3>
              <div className="flex flex-wrap gap-3">
                {evaluation.improvements.map((s, i) => (
                  <span key={i} className="px-5 py-2 bg-amber-50 border border-amber-100 text-amber-700 text-[10px] font-black rounded-full uppercase tracking-widest">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-2xl">
          <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3 tracking-tight uppercase">
            <Award className="w-6 h-6 text-brand" />
            Detailed Feedback
          </h3>
          <div className="prose prose-slate max-w-none prose-p:font-bold prose-headings:font-black">
            <Markdown>{evaluation.feedback}</Markdown>
          </div>
        </div>

        <div className="flex justify-center gap-6">
          <button
            onClick={() => {
              setIsStarted(false);
              setEvaluation(null);
              setCurrentQuestionIndex(0);
              setAnswers([]);
            }}
            className="px-12 py-5 bg-slate-900 text-white rounded-3xl font-black text-base hover:bg-brand transition-all flex items-center gap-3 shadow-2xl"
          >
            <RotateCcw className="w-5 h-5" />
            Try Again
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto h-[700px] flex flex-col bg-white rounded-[40px] border border-slate-100 shadow-2xl overflow-hidden relative">
      {/* Progress */}
      <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-white/80 backdrop-blur-xl">
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center text-brand font-black text-xl shadow-xl">
            {currentQuestionIndex + 1}
          </div>
          <div>
            <div className="text-lg font-black text-slate-900 tracking-tight uppercase">Question {currentQuestionIndex + 1} of {questions.length}</div>
            <div className="w-48 h-2 bg-slate-100 rounded-full mt-2 overflow-hidden shadow-inner">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                className="h-full bg-brand rounded-full" 
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
          <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
          Live Session
        </div>
      </div>

      {/* Question Area */}
      <div className="flex-1 p-12 flex flex-col items-center justify-center text-center space-y-12 bg-slate-50/30">
        <AnimatePresence mode="wait">
          <motion.h2
            key={currentQuestionIndex}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl md:text-4xl font-black text-slate-900 leading-[1.1] tracking-tight max-w-2xl uppercase italic"
          >
            "{questions[currentQuestionIndex]?.text}"
          </motion.h2>
        </AnimatePresence>

        <div className="w-full max-w-2xl group">
          <textarea
            value={currentAnswer}
            onChange={(e) => setCurrentAnswer(e.target.value)}
            placeholder="Type your professional response here..."
            className="w-full h-48 p-8 bg-white border border-slate-100 rounded-[32px] text-lg font-bold text-slate-900 focus:ring-4 focus:ring-orange-50 outline-none transition-all resize-none shadow-inner placeholder:text-slate-300"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="p-8 bg-white border-t border-slate-50 flex justify-between items-center">
        <button className="p-5 bg-slate-50 border border-slate-100 text-slate-400 rounded-2xl hover:text-brand hover:bg-white transition-all shadow-sm">
          <Mic className="w-8 h-8" />
        </button>
        <button
          onClick={handleNext}
          disabled={!currentAnswer.trim() || isEvaluating}
          className="px-12 py-5 bg-slate-900 text-white rounded-3xl font-black text-base hover:bg-brand transition-all shadow-2xl flex items-center gap-3 group"
        >
          {isEvaluating ? <Loader2 className="w-6 h-6 animate-spin" /> : (currentQuestionIndex === questions.length - 1 ? 'Finish Interview' : 'Next Question')}
          {!isEvaluating && <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />}
        </button>
      </div>
    </div>
  );
}
