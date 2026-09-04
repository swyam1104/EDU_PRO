import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Brain, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight, 
  Play,
  Timer,
  BarChart3,
  Loader2,
  GraduationCap
} from 'lucide-react';
import { cn } from '../lib/utils';
import { GoogleGenAI } from "@google/genai";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY is missing. Please ensure it is set in your environment variables.");
}
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY || '' });

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const assessmentTypes = [
  { id: 'aptitude', title: 'Aptitude Test', icon: Brain, color: 'text-[#F37021]', bg: 'bg-orange-50', time: 15 },
  { id: 'verbal', title: 'Verbal Ability', icon: Brain, color: 'text-purple-600', bg: 'bg-purple-50', time: 10 },
  { id: 'problem-solving', title: 'Problem Solving', icon: Brain, color: 'text-emerald-600', bg: 'bg-emerald-50', time: 20 },
  { id: 'critical-thinking', title: 'Critical Thinking', icon: Brain, color: 'text-amber-600', bg: 'bg-amber-50', time: 15 }
];

export default function Assessments() {
  const [activeTest, setActiveTest] = useState<string | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const startTest = async (type: string) => {
    setIsLoading(true);
    setActiveTest(type);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Generate 5 multiple choice questions for a ${type} assessment. Format as JSON array of objects with: question, options (array of 4 strings), correctAnswer (index 0-3), and explanation.`,
        config: {
          responseMimeType: "application/json"
        }
      });

      const qList = JSON.parse(response.text || "[]").map((q: any, i: number) => ({ ...q, id: i + 1 }));
      setQuestions(qList);
      setTimeLeft(assessmentTypes.find(t => t.id === type)!.time * 60);
      setIsFinished(false);
      setCurrentIndex(0);
      setAnswers([]);
    } catch (error) {
      console.error("Error loading questions:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (activeTest && timeLeft > 0 && !isFinished) {
      const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && activeTest && !isFinished) {
      setIsFinished(true);
    }
  }, [timeLeft, activeTest, isFinished]);

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = optionIndex;
    setAnswers(newAnswers);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const calculateScore = () => {
    return answers.reduce((acc, ans, i) => acc + (ans === questions[i].correctAnswer ? 1 : 0), 0);
  };

  if (!activeTest) {
    return (
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight uppercase">Skill Assessments</h1>
          <p className="text-slate-400 font-black uppercase tracking-widest text-[10px] mt-2">Validate your expertise with timed AI-generated tests</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {assessmentTypes.map((test) => (
            <div key={test.id} className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-2xl hover:border-brand transition-all group relative overflow-hidden">
              <div className="flex justify-between items-start mb-8">
                <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center shadow-inner", test.bg)}>
                  <test.icon className={cn("w-8 h-8", test.color)} />
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-100 rounded-full text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  <Clock className="w-4 h-4" />
                  {test.time} Mins
                </div>
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight uppercase">{test.title}</h3>
              <p className="text-base text-slate-500 font-bold mb-10 leading-relaxed">Test your {test.title.toLowerCase()} with industry-standard questions and detailed explanations.</p>
              <button
                onClick={() => startTest(test.id)}
                disabled={isLoading}
                className="w-full py-5 bg-slate-900 text-white rounded-3xl font-black text-base hover:bg-brand transition-all flex items-center justify-center gap-3 shadow-2xl group"
              >
                {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Play className="w-5 h-5 fill-brand group-hover:scale-110 transition-transform" />}
                Start Assessment
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (isFinished) {
    const score = calculateScore();
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl mx-auto space-y-10"
      >
        <div className="bg-white p-12 rounded-[40px] border border-slate-100 shadow-2xl text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-brand" />
          <div className="w-24 h-24 bg-slate-900 rounded-[32px] flex items-center justify-center mx-auto mb-8 shadow-xl p-4">
            <GraduationCap className="w-12 h-12 text-brand" />
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-3 tracking-tight uppercase">Assessment Completed!</h2>
          <p className="text-slate-400 font-black uppercase tracking-widest text-[10px] mb-12">Comprehensive performance breakdown</p>
          
          <div className="grid grid-cols-2 gap-8 mb-16">
            <div className="p-8 bg-slate-50 border border-slate-100 rounded-[32px] shadow-inner">
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Final Score</div>
              <div className="text-5xl font-black text-brand tracking-tighter">{score} / {questions.length}</div>
            </div>
            <div className="p-8 bg-slate-50 border border-slate-100 rounded-[32px] shadow-inner">
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Accuracy</div>
              <div className="text-5xl font-black text-emerald-600 tracking-tighter">{Math.round((score / questions.length) * 100)}%</div>
            </div>
          </div>

          <div className="space-y-6 text-left">
            <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3 tracking-tight uppercase">
              <BarChart3 className="w-6 h-6 text-brand" />
              Question Review
            </h3>
            {questions.map((q, i) => (
              <div key={q.id} className="p-8 rounded-[32px] bg-white border border-slate-100 shadow-sm relative overflow-hidden">
                <div className="flex justify-between items-start gap-6 mb-6">
                  <div className="text-lg font-black text-slate-900 leading-tight uppercase italic">"{q.question}"</div>
                  {answers[i] === q.correctAnswer ? (
                    <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                      <AlertCircle className="w-6 h-6 text-red-500" />
                    </div>
                  )}
                </div>
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 text-sm font-bold text-slate-600 leading-relaxed">
                  <span className="font-black text-brand uppercase tracking-widest text-[10px] block mb-2">AI Explanation</span> 
                  {q.explanation}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setActiveTest(null)}
            className="mt-16 px-16 py-5 bg-slate-900 text-white rounded-3xl font-black text-base hover:bg-brand transition-all shadow-2xl"
          >
            Back to Assessments
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto h-[750px] flex flex-col bg-white rounded-[40px] border border-slate-100 shadow-2xl overflow-hidden relative">
      {/* Header */}
      <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-white/80 backdrop-blur-xl">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center text-brand font-black text-xl shadow-xl">
              {currentIndex + 1}
            </div>
            <div>
              <div className="text-lg font-black text-slate-900 tracking-tight uppercase">Question {currentIndex + 1} of {questions.length}</div>
              <div className="w-32 h-1.5 bg-slate-100 rounded-full mt-2 overflow-hidden shadow-inner">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
                  className="h-full bg-brand" 
                />
              </div>
            </div>
          </div>
          <div className="h-10 w-px bg-slate-100" />
          <div className="flex items-center gap-3 text-brand font-black text-xl tracking-tighter">
            <Timer className="w-6 h-6" />
            {formatTime(timeLeft)}
          </div>
        </div>
        <button 
          onClick={() => setIsFinished(true)}
          className="text-[10px] font-black text-red-600 hover:bg-red-50 px-6 py-3 bg-white border border-red-100 rounded-full transition-all uppercase tracking-widest"
        >
          Finish Test
        </button>
      </div>

      {/* Question Area */}
      <div className="flex-1 p-12 overflow-y-auto bg-slate-50/30">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-12"
          >
            <h2 className="text-3xl font-black text-slate-900 leading-[1.1] tracking-tight max-w-3xl uppercase italic">
              "{questions[currentIndex]?.question}"
            </h2>

            <div className="grid grid-cols-1 gap-6">
              {questions[currentIndex]?.options.map((option, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  className={cn(
                    "p-8 rounded-[32px] border text-left transition-all duration-500 flex items-center gap-6 group relative overflow-hidden",
                    answers[currentIndex] === i 
                      ? "bg-slate-900 border-slate-900 shadow-2xl shadow-slate-200" 
                      : "bg-white border-slate-100 hover:border-brand"
                  )}
                >
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg shadow-inner transition-colors duration-500",
                    answers[currentIndex] === i ? "bg-white text-brand" : "bg-slate-50 text-slate-400"
                  )}>
                    {String.fromCharCode(65 + i)}
                  </div>
                  <span className={cn("text-lg font-black transition-colors duration-500 uppercase", answers[currentIndex] === i ? "text-white" : "text-slate-900")}>{option}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="p-8 bg-white border-t border-slate-50 flex justify-between items-center">
        <button
          onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
          disabled={currentIndex === 0}
          className="px-8 py-4 text-[10px] font-black text-slate-400 hover:text-brand disabled:opacity-30 transition-all uppercase tracking-widest"
        >
          Previous
        </button>
        <button
          onClick={() => {
            if (currentIndex < questions.length - 1) {
              setCurrentIndex(prev => prev + 1);
            } else {
              setIsFinished(true);
            }
          }}
          className="px-12 py-5 bg-slate-900 text-white rounded-3xl font-black text-base hover:bg-brand transition-all shadow-2xl flex items-center gap-3 group"
        >
          {currentIndex === questions.length - 1 ? 'Submit Test' : 'Next Question'}
          <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}
