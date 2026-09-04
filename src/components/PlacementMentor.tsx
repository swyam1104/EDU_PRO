import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Send, Bot, User, Loader2, Sparkles, MessageSquare, GraduationCap } from 'lucide-react';
import Markdown from 'react-markdown';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile } from '../types';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY is missing. Please ensure it is set in your environment variables.");
}
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY || '' });

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const quickPrompts = [
  "How to prepare for TCS NQT?",
  "Resume tips for LPU students",
  "Top DSA topics for placements",
  "Mock interview practice"
];

import { db, handleFirestoreError, OperationType } from '../firebase';
import { collection, addDoc, serverTimestamp, query, orderBy, limit, onSnapshot } from 'firebase/firestore';

export default function PlacementMentor({ user }: { user: UserProfile }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Load chat history
  useEffect(() => {
    if (!user.uid) return;

    // Local storage fallback for demo users or offline mode
    if (user.uid.startsWith('demo-')) {
      const saved = localStorage.getItem(`edupro_chats_${user.uid}`);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setMessages(parsed);
            return;
          }
        } catch (_) {}
      }
      setMessages([
        { role: 'assistant', content: `Hi ${user.name}! I'm your **EduPro AI Mentor**. I'm here to help you navigate your B.Tech ${user.branch} career journey at LPU. What's on your mind today?` }
      ]);
      return;
    }

    const chatsRef = collection(db, 'users', user.uid, 'chats');
    const q = query(chatsRef, orderBy('timestamp', 'asc'), limit(50));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const history = snapshot.docs.map(doc => ({
        role: doc.data().role,
        content: doc.data().content
      })) as Message[];

      if (history.length === 0) {
        setMessages([
          { role: 'assistant', content: `Hi ${user.name}! I'm your **EduPro AI Mentor**. I'm here to help you navigate your B.Tech ${user.branch} career journey at LPU. What's on your mind today?` }
        ]);
      } else {
        setMessages(history);
      }
    }, (error) => {
      console.warn("Firestore chat subscription notice (using local storage fallback):", error);
      const saved = localStorage.getItem(`edupro_chats_${user.uid}`);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setMessages(parsed);
            return;
          }
        } catch (_) {}
      }
      setMessages(prev => prev.length === 0 ? [
        { role: 'assistant', content: `Hi ${user.name}! I'm your **EduPro AI Mentor**. I'm here to help you navigate your B.Tech ${user.branch} career journey at LPU. What's on your mind today?` }
      ] : prev);
    });

    return () => unsubscribe();
  }, [user.uid, user.name, user.branch]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const saveMessage = async (role: 'user' | 'assistant', content: string) => {
    if (!user.uid) return;

    if (user.uid.startsWith('demo-')) {
      setMessages(prev => {
        const next = [...prev, { role, content }];
        try {
          localStorage.setItem(`edupro_chats_${user.uid}`, JSON.stringify(next));
        } catch (_) {}
        return next;
      });
      return;
    }

    try {
      await addDoc(collection(db, 'users', user.uid, 'chats'), {
        role,
        content,
        timestamp: serverTimestamp()
      });
    } catch (error) {
      console.warn("Could not write chat to Firestore, caching locally:", error);
      setMessages(prev => {
        const next = [...prev, { role, content }];
        try {
          localStorage.setItem(`edupro_chats_${user.uid}`, JSON.stringify(next));
        } catch (_) {}
        return next;
      });
    }
  };

  const handleSend = async (text: string = input) => {
    const messageText = text.trim();
    if (!messageText || isLoading) return;

    setInput('');
    // Optimistic update is handled by onSnapshot if we save to DB
    // But for better UX, we can keep local state or just wait for DB
    // Let's save to DB immediately
    await saveMessage('user', messageText);
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [...messages, { role: 'user', content: messageText }].map(m => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }]
        })),
        config: {
          systemInstruction: `You are a professional EduPro AI Mentor for B.Tech ${user.branch} students at Lovely Professional University (LPU). 
          Keep your responses short, actionable, and formatted with markdown. 
          Focus on LPU specific placement context (TCS, Cognizant, Wipro, Capgemini, etc.). 
          Be encouraging, highly professional, and use student-friendly language.`,
        }
      });

      const assistantMessage = response.text || "I'm sorry, I couldn't process that.";
      await saveMessage('assistant', assistantMessage);
    } catch (error) {
      console.error("AI Error:", error);
      await saveMessage('assistant', "Sorry, I encountered an error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full w-full bg-white relative">
      {/* Header */}
      <div className="px-12 py-6 border-b border-slate-50 bg-white/80 backdrop-blur-xl flex items-center justify-between z-10">
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center shadow-xl p-2">
            <GraduationCap className="w-8 h-8 text-brand" />
          </div>
          <div>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight uppercase">AI Placement Mentor</h3>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active • LPU Specialized</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-3 text-slate-400 hover:text-brand hover:bg-slate-50 rounded-2xl transition-all border border-slate-50 shadow-sm">
            <MessageSquare className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-12 py-10 space-y-10 bg-slate-50/30">
        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "flex gap-5",
                msg.role === 'user' ? "flex-row-reverse" : ""
              )}
            >
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-lg",
                msg.role === 'user' ? "bg-slate-900" : "bg-white border border-slate-100"
              )}>
                {msg.role === 'user' ? <User className="w-6 h-6 text-white" /> : <Sparkles className="w-6 h-6 text-brand" />}
              </div>
              <div className={cn(
                "p-6 rounded-[32px] text-base leading-relaxed max-w-[75%] shadow-xl",
                msg.role === 'user' 
                  ? "bg-brand text-white rounded-tr-none shadow-orange-200" 
                  : "bg-white border border-slate-100 text-slate-700 rounded-tl-none"
              )}>
                <div className={cn(
                  "prose prose-sm max-w-none",
                  msg.role === 'user' ? "prose-invert" : "prose-slate"
                )}>
                  <Markdown>{msg.content}</Markdown>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-5"
          >
            <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center shrink-0 shadow-lg">
              <Loader2 className="w-6 h-6 text-brand animate-spin" />
            </div>
            <div className="p-6 rounded-[32px] bg-white border border-slate-100 rounded-tl-none shadow-xl">
              <div className="flex gap-2">
                <span className="w-2.5 h-2.5 bg-brand rounded-full animate-bounce" />
                <span className="w-2.5 h-2.5 bg-brand rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-2.5 h-2.5 bg-brand rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Footer */}
      <div className="px-12 py-8 bg-white border-t border-slate-50 z-10">
        {/* Quick Prompts */}
        <div className="flex flex-wrap gap-3 mb-6">
          {quickPrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleSend(prompt)}
              className="px-4 py-2 bg-white text-slate-600 text-[10px] font-black rounded-full border border-slate-100 hover:bg-brand hover:text-white hover:shadow-lg hover:shadow-orange-200 transition-all duration-300 uppercase tracking-widest"
            >
              {prompt}
            </button>
          ))}
        </div>

        <div className="relative flex items-center group">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask your placement mentor..."
            className="w-full pl-8 pr-20 py-5 bg-slate-50 border border-slate-100 rounded-3xl text-base font-bold text-slate-900 focus:ring-4 focus:ring-orange-50 outline-none transition-all placeholder:text-slate-400 shadow-inner"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || isLoading}
            className="absolute right-3 p-4 bg-slate-900 text-white rounded-2xl hover:bg-brand disabled:opacity-50 transition-all shadow-xl group-hover:scale-105"
          >
            <Send className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
