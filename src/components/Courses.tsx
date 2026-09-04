import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Filter, 
  BookOpen, 
  Clock, 
  BarChart, 
  ChevronRight,
  Star,
  PlayCircle,
  GraduationCap,
  ArrowLeft,
  CheckCircle2,
  FileText,
  Video,
  Code2,
  Lock,
  Trophy
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Course, CourseMaterial, CourseTestQuestion } from '../types';
import Markdown from 'react-markdown';

const allCourses: Course[] = [
  {
    id: '1',
    title: 'Data Structures & Algorithms',
    description: 'Master arrays, linked lists, trees, and graphs with LPU-specific placement problems.',
    category: 'Core',
    difficulty: 'Intermediate',
    progress: 0,
    modules: 3,
    image: 'https://picsum.photos/seed/dsa/400/200',
    materials: [
      {
        id: 'm1',
        title: 'Introduction to Time Complexity',
        type: 'reading',
        content: `### Big O Notation
Understanding how your code scales is the first step to mastering DSA. 
- **O(1)**: Constant time
- **O(n)**: Linear time
- **O(log n)**: Logarithmic time
- **O(n^2)**: Quadratic time

In LPU placements, companies like TCS and Cognizant often ask about the time complexity of basic sorting algorithms.`
      },
      {
        id: 'm2',
        title: 'Mastering Linked Lists',
        type: 'code',
        content: `class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

// Common interview question: Reverse a Linked List
function reverse(head) {
  let prev = null;
  let current = head;
  while (current) {
    let next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }
  return prev;
}`
      },
      {
        id: 'm3',
        title: 'Binary Search Trees',
        type: 'video',
        content: 'https://www.youtube.com/embed/sf_9L746X98'
      }
    ],
    finalTest: [
      {
        question: "What is the time complexity of searching in a balanced Binary Search Tree?",
        options: ["O(n)", "O(log n)", "O(n^2)", "O(1)"],
        correctAnswer: 1
      },
      {
        question: "Which data structure uses LIFO (Last In First Out) principle?",
        options: ["Queue", "Linked List", "Stack", "Array"],
        correctAnswer: 2
      }
    ]
  },
  {
    id: '2',
    title: 'Full Stack Web Development',
    description: 'Build production-ready apps using React, Node, and MongoDB.',
    category: 'Development',
    difficulty: 'Advanced',
    progress: 0,
    modules: 3,
    image: 'https://picsum.photos/seed/web/400/200',
    materials: [
      {
        id: 'w1',
        title: 'React Hooks Deep Dive',
        type: 'reading',
        content: `### Why Hooks?
Hooks allow you to use state and other React features without writing a class.
- **useState**: For local state management.
- **useEffect**: For side effects (API calls, subscriptions).
- **useContext**: For global state without prop drilling.`
      },
      {
        id: 'w2',
        title: 'Building a REST API with Express',
        type: 'code',
        content: `const express = require('express');
const app = express();

app.get('/api/users', (req, res) => {
  res.json([{ id: 1, name: 'LPU Student' }]);
});

app.listen(3000, () => console.log('Server running on port 3000'));`
      },
      {
        id: 'w3',
        title: 'MongoDB Schema Design',
        type: 'reading',
        content: 'Learn how to design efficient NoSQL schemas for your placement projects.'
      }
    ],
    finalTest: [
      {
        question: "Which hook is used to perform side effects in a functional component?",
        options: ["useState", "useContext", "useEffect", "useReducer"],
        correctAnswer: 2
      },
      {
        question: "What does MERN stand for?",
        options: ["MySQL, Express, React, Node", "MongoDB, Express, React, Node", "MongoDB, Ember, React, Node", "MySQL, Express, Ruby, Node"],
        correctAnswer: 1
      }
    ]
  },
  {
    id: '3',
    title: 'Soft Skills for Placements',
    description: 'Communication, body language, and professional etiquette for LPU students.',
    category: 'Soft Skills',
    difficulty: 'Beginner',
    progress: 0,
    modules: 3,
    image: 'https://picsum.photos/seed/soft/400/200',
    materials: [
      {
        id: 's1',
        title: 'The STAR Method for Interviews',
        type: 'reading',
        content: `### Situation, Task, Action, Result
Use this framework to answer behavioral questions.
- **Situation**: Set the scene.
- **Task**: What was the challenge?
- **Action**: What did YOU do?
- **Result**: What was the outcome?`
      },
      {
        id: 's2',
        title: 'Effective Email Communication',
        type: 'reading',
        content: 'Learn how to write professional emails to recruiters and hiring managers.'
      },
      {
        id: 's3',
        title: 'Body Language Basics',
        type: 'video',
        content: 'https://www.youtube.com/embed/69_mO6s7h3I'
      }
    ],
    finalTest: [
      {
        question: "What does the 'A' in STAR method stand for?",
        options: ["Ability", "Action", "Achievement", "Aptitude"],
        correctAnswer: 1
      },
      {
        question: "Which of these is a key part of active listening?",
        options: ["Interrupting to show interest", "Maintaining eye contact", "Checking your phone", "Preparing your next answer while they speak"],
        correctAnswer: 1
      }
    ]
  }
];

const categories = ['All', 'Core', 'Development', 'Soft Skills'];

export default function Courses() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [activeMaterialIndex, setActiveMaterialIndex] = useState(0);
  const [showTest, setShowTest] = useState(false);
  const [testAnswers, setTestAnswers] = useState<number[]>([]);
  const [testFinished, setTestFinished] = useState(false);

  const filteredCourses = allCourses.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase()) || 
                         c.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'All' || c.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleStartCourse = (course: Course) => {
    setSelectedCourse(course);
    setActiveMaterialIndex(0);
    setShowTest(false);
    setTestFinished(false);
    setTestAnswers([]);
  };

  const handleFinishMaterial = () => {
    if (selectedCourse && activeMaterialIndex < (selectedCourse.materials?.length || 0) - 1) {
      setActiveMaterialIndex(prev => prev + 1);
    } else {
      setShowTest(true);
    }
  };

  const handleTestSubmit = () => {
    setTestFinished(true);
    // In a real app, we would update the course progress in the database here
  };

  if (selectedCourse) {
    const currentMaterial = selectedCourse.materials?.[activeMaterialIndex];
    const score = testAnswers.reduce((acc, ans, i) => acc + (ans === selectedCourse.finalTest?.[i].correctAnswer ? 1 : 0), 0);

    return (
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => setSelectedCourse(null)}
            className="flex items-center gap-2 text-slate-400 hover:text-brand font-bold uppercase tracking-widest text-[10px] transition-all group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Learning Path
          </button>
          <div className="flex items-center gap-3">
            <div className="px-4 py-1.5 rounded-full bg-orange-50 text-brand text-[10px] font-black uppercase tracking-widest border border-orange-100">
              {selectedCourse.category}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-[32px] border border-slate-100 premium-shadow">
              <h2 className="text-xl font-black text-slate-900 mb-8 leading-tight">{selectedCourse.title}</h2>
              <div className="space-y-3">
                {selectedCourse.materials?.map((m, i) => {
                  const isLocked = i > activeMaterialIndex && !showTest;
                  const isCompleted = i < activeMaterialIndex || showTest;
                  const isActive = !showTest && activeMaterialIndex === i;

                  return (
                    <button
                      key={m.id}
                      disabled={isLocked}
                      onClick={() => {
                        setActiveMaterialIndex(i);
                        setShowTest(false);
                      }}
                      className={cn(
                        "w-full flex items-center gap-4 p-4 rounded-2xl text-left transition-all duration-300 relative group",
                        isActive 
                          ? "bg-slate-900 text-white shadow-xl scale-[1.02]" 
                          : isLocked 
                            ? "opacity-40 cursor-not-allowed" 
                            : "hover:bg-slate-50 text-slate-600"
                      )}
                    >
                      <div className={cn(
                        "w-9 h-9 rounded-xl flex items-center justify-center shrink-0",
                        isActive ? "bg-white/20" : "bg-slate-100"
                      )}>
                        {isLocked ? <Lock className="w-4 h-4" /> : m.type === 'video' ? <Video className="w-4 h-4" /> : m.type === 'code' ? <Code2 className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[9px] font-black uppercase tracking-widest mb-0.5 opacity-60">{m.type}</div>
                        <div className="text-xs font-bold truncate">{m.title}</div>
                      </div>
                      {isCompleted && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                    </button>
                  );
                })}
                <button
                  disabled={activeMaterialIndex < (selectedCourse.materials?.length || 0) - 1}
                  onClick={() => setShowTest(true)}
                  className={cn(
                    "w-full flex items-center gap-4 p-4 rounded-2xl text-left transition-all duration-300",
                    showTest 
                      ? "bg-brand text-white shadow-xl scale-[1.02]" 
                      : activeMaterialIndex < (selectedCourse.materials?.length || 0) - 1
                        ? "opacity-40 cursor-not-allowed"
                        : "hover:bg-slate-50 text-slate-600"
                  )}
                >
                  <div className={cn(
                    "w-9 h-9 rounded-xl flex items-center justify-center shrink-0",
                    showTest ? "bg-white/20" : "bg-slate-100"
                  )}>
                    <Trophy className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[9px] font-black uppercase tracking-widest mb-0.5 opacity-60">Assessment</div>
                    <div className="text-xs font-bold truncate">Final Test</div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {!showTest ? (
                <motion.div
                  key={currentMaterial?.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-white p-12 rounded-[40px] border border-slate-100 premium-shadow min-h-[600px] flex flex-col"
                >
                  <div className="flex items-center justify-between mb-12 pb-8 border-b border-slate-50">
                    <div className="flex items-center gap-5">
                      <div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center shadow-inner">
                        {currentMaterial?.type === 'video' ? <Video className="w-6 h-6 text-brand" /> : currentMaterial?.type === 'code' ? <Code2 className="w-6 h-6 text-brand" /> : <FileText className="w-6 h-6 text-brand" />}
                      </div>
                      <div>
                        <div className="text-[10px] font-black text-brand uppercase tracking-[0.3em] mb-1">Module {activeMaterialIndex + 1}</div>
                        <h3 className="text-3xl font-black text-slate-900 tracking-tight">{currentMaterial?.title}</h3>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 prose prose-slate max-w-none prose-headings:font-black prose-p:text-lg prose-p:leading-relaxed prose-p:font-medium prose-strong:text-slate-900">
                    {currentMaterial?.type === 'video' ? (
                      <div className="aspect-video rounded-[32px] overflow-hidden shadow-2xl border border-slate-100">
                        <iframe 
                          src={currentMaterial.content} 
                          className="w-full h-full" 
                          allowFullScreen 
                          title={currentMaterial.title}
                        />
                      </div>
                    ) : currentMaterial?.type === 'code' ? (
                      <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-brand to-brand-dark rounded-[24px] blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
                        <pre className="relative p-8 rounded-[20px] bg-slate-900 text-emerald-400 font-mono text-sm overflow-x-auto shadow-2xl">
                          <code>{currentMaterial.content}</code>
                        </pre>
                      </div>
                    ) : (
                      <div className="bg-slate-50/50 p-10 rounded-[32px] border border-slate-100">
                        <Markdown>{currentMaterial?.content}</Markdown>
                      </div>
                    )}
                  </div>

                  <div className="mt-12 flex justify-end">
                    <button 
                      onClick={handleFinishMaterial}
                      className="px-12 py-5 bg-slate-900 text-white rounded-2xl font-black text-sm hover:bg-brand transition-all flex items-center justify-center gap-3 shadow-xl hover:shadow-orange-200"
                    >
                      {activeMaterialIndex === (selectedCourse.materials?.length || 0) - 1 ? 'Unlock Final Test' : 'Complete & Next'}
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="test"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white p-12 rounded-[40px] border border-slate-100 premium-shadow min-h-[600px]"
                >
                  {!testFinished ? (
                    <div className="space-y-12">
                      <div className="text-center space-y-4">
                        <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
                          <Trophy className="w-8 h-8 text-brand" />
                        </div>
                        <h3 className="text-3xl font-black text-slate-900 tracking-tight">Final Assessment</h3>
                        <p className="text-slate-400 font-black uppercase tracking-widest text-[10px]">Pass this test to earn your course completion badge</p>
                      </div>

                      <div className="space-y-12 max-w-3xl mx-auto">
                        {selectedCourse.finalTest?.map((q, qIndex) => (
                          <div key={qIndex} className="space-y-6 p-8 rounded-[32px] bg-slate-50/50 border border-slate-100">
                            <div className="text-lg font-black text-slate-900 flex gap-4">
                              <span className="text-brand">0{qIndex + 1}</span>
                              {q.question}
                            </div>
                            <div className="grid grid-cols-1 gap-3">
                              {q.options.map((opt, oIndex) => (
                                <button
                                  key={oIndex}
                                  onClick={() => {
                                    const newAns = [...testAnswers];
                                    newAns[qIndex] = oIndex;
                                    setTestAnswers(newAns);
                                  }}
                                  className={cn(
                                    "p-5 rounded-2xl border text-left font-bold transition-all text-sm",
                                    testAnswers[qIndex] === oIndex 
                                      ? "bg-slate-900 text-white border-slate-900 shadow-lg scale-[1.01]" 
                                      : "bg-white border-slate-100 hover:border-brand hover:bg-orange-50/30"
                                  )}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex justify-center pt-8">
                        <button 
                          onClick={handleTestSubmit}
                          disabled={testAnswers.length < (selectedCourse.finalTest?.length || 0)}
                          className="px-16 py-6 bg-brand text-white rounded-2xl font-black text-base hover:bg-brand-dark disabled:opacity-50 transition-all shadow-2xl shadow-orange-200"
                        >
                          Submit Final Assessment
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center space-y-10 py-12">
                      <div className="w-28 h-28 bg-emerald-50 rounded-[40px] flex items-center justify-center mx-auto shadow-inner">
                        <CheckCircle2 className="w-14 h-14 text-emerald-500" />
                      </div>
                      <div>
                        <h3 className="text-4xl font-black text-slate-900 tracking-tight mb-4 uppercase">Course Certified</h3>
                        <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">You have successfully mastered {selectedCourse.title}</p>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-6 max-w-sm mx-auto">
                        <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100">
                          <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Final Score</div>
                          <div className="text-4xl font-black text-slate-900">{score}/{selectedCourse.finalTest?.length}</div>
                        </div>
                        <div className="p-8 bg-emerald-50 rounded-3xl border border-emerald-100">
                          <div className="text-[9px] font-black text-emerald-600 uppercase tracking-widest mb-2">Result</div>
                          <div className="text-4xl font-black text-emerald-600">PASS</div>
                        </div>
                      </div>

                      <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button 
                          onClick={() => setSelectedCourse(null)}
                          className="px-12 py-5 bg-slate-900 text-white rounded-2xl font-black text-sm hover:bg-brand transition-all shadow-xl"
                        >
                          Continue Learning
                        </button>
                        <button className="px-12 py-5 bg-white text-slate-900 border border-slate-200 rounded-2xl font-black text-sm hover:bg-slate-50 transition-all">
                          Download Certificate
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-16">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 text-brand text-[10px] font-black uppercase tracking-[0.3em] border border-orange-100">
            <BookOpen className="w-3.5 h-3.5" />
            Mentor AI Active
          </div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase leading-none">Knowledge <br /><span className="text-brand">Architect</span></h1>
          <p className="text-slate-500 font-bold max-w-xl text-lg tracking-tight leading-relaxed">"I've curated the most relevant technical and professional curriculum for your success at LPU. Let's build your expertise, module by module."</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="relative group w-full sm:w-80">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand transition-colors" />
            <input 
              type="text" 
              placeholder="Search curriculum..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-14 pr-8 py-5 bg-white border border-slate-100 rounded-2xl text-sm font-bold text-slate-900 focus:ring-4 focus:ring-orange-50 outline-none transition-all placeholder:text-slate-300 premium-shadow"
            />
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-4">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "px-10 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300",
              activeCategory === cat 
                ? "bg-slate-900 text-white shadow-xl scale-105" 
                : "bg-white text-slate-400 border border-slate-100 hover:border-brand hover:text-brand premium-shadow"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {filteredCourses.map((course, i) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="bg-white rounded-[48px] border border-slate-100 overflow-hidden premium-shadow hover:shadow-2xl hover:shadow-orange-100/50 transition-all group relative flex flex-col"
          >
            <div className="h-64 relative overflow-hidden">
              <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-8 left-8 flex gap-3">
                <div className="px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-full text-[9px] font-black uppercase tracking-widest text-slate-900 shadow-sm">
                  {course.category}
                </div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 scale-90 group-hover:scale-100">
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-2xl">
                  <PlayCircle className="w-8 h-8 text-brand fill-brand/10" />
                </div>
              </div>
            </div>
            <div className="p-10 flex-1 flex flex-col">
              <div className="flex items-center gap-2 mb-4">
                <div className={cn(
                  "w-2 h-2 rounded-full",
                  course.difficulty === 'Beginner' ? "bg-emerald-400" : course.difficulty === 'Intermediate' ? "bg-amber-400" : "bg-red-400"
                )} />
                <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">{course.difficulty}</span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-brand transition-colors tracking-tight leading-tight uppercase">{course.title}</h3>
              <p className="text-base text-slate-500 font-bold mb-10 line-clamp-2 leading-relaxed tracking-tight">{course.description}</p>
              
              <div className="mt-auto space-y-8">
                <div className="flex items-center justify-between text-[9px] font-black text-slate-400 uppercase tracking-widest">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-3.5 h-3.5" />
                    {course.modules} Modules
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5" />
                    {course.modules * 2}h Total
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{course.progress}% Completed</span>
                  </div>
                  <div className="w-full h-2 bg-slate-50 rounded-full overflow-hidden shadow-inner border border-slate-100">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${course.progress}%` }}
                      className={cn("h-full rounded-full transition-all duration-1000", course.progress === 100 ? "bg-emerald-500" : "bg-brand")} 
                    />
                  </div>
                </div>

                <button 
                  onClick={() => handleStartCourse(course)}
                  className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-xs hover:bg-brand transition-all flex items-center justify-center gap-3 group/btn shadow-xl hover:shadow-orange-200"
                >
                  {course.progress === 0 ? 'Initialize Learning' : 'Resume Path'}
                  <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
