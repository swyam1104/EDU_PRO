import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GraduationCap, 
  LogIn, 
  User, 
  BookOpen, 
  Target, 
  ChevronRight, 
  Loader2, 
  Sparkles, 
  AlertCircle, 
  ExternalLink, 
  Copy, 
  Check, 
  Zap, 
  ArrowRight 
} from 'lucide-react';
import { loginWithGoogle, formatAuthError, AuthErrorInfo } from '../../firebase';
import { useAuth } from '../../contexts/AuthContext';
import { cn } from '../../lib/utils';

export default function Login() {
  const { user, profile, completeProfile, loginAsDemoStudent, loading } = useAuth();
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authError, setAuthError] = useState<AuthErrorInfo | null>(null);
  const [copiedDomain, setCopiedDomain] = useState(false);
  const [step, setStep] = useState<'login' | 'profile'>('login');
  
  // Profile Form State
  const [formData, setFormData] = useState({
    name: '',
    registrationId: '',
    university: 'Lovely Professional University',
    branch: 'Computer Science & Engineering',
    year: '3rd'
  });

  const handleGoogleLogin = async (useRedirect = false) => {
    setIsSigningIn(true);
    setAuthError(null);
    try {
      await loginWithGoogle(useRedirect);
      // Auth state change will be handled by AuthContext
    } catch (error: any) {
      console.error("Login Error:", error);
      const formatted = formatAuthError(error);
      setAuthError(formatted);
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleCopyDomain = () => {
    const domain = typeof window !== 'undefined' ? window.location.hostname : 'cheerful-lily-554782.netlify.app';
    navigator.clipboard.writeText(domain);
    setCopiedDomain(true);
    setTimeout(() => setCopiedDomain(false), 2500);
  };

  const handleQuickDemoAccess = () => {
    loginAsDemoStudent();
  };

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSigningIn(true);
    try {
      await completeProfile(formData);
    } catch (error) {
      console.error("Profile Submit Error:", error);
    } finally {
      setIsSigningIn(false);
    }
  };

  // If user is logged in but has no profile, show profile form
  React.useEffect(() => {
    if (user && !profile && !loading) {
      setStep('profile');
      setFormData(prev => ({ ...prev, name: user.displayName || '' }));
    }
  }, [user, profile, loading]);

  return (
    <div className="min-h-[100dvh] bg-white flex flex-col items-center justify-center p-6 relative overflow-hidden selection:bg-orange-100 selection:text-orange-900">
      {/* Background Accents */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand/5 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-orange-50 rounded-full blur-[120px] -z-10 animate-pulse [animation-delay:2s]" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-20 h-20 bg-slate-900 rounded-[24px] flex items-center justify-center shadow-2xl p-4 mb-6">
            <GraduationCap className="w-10 h-10 text-brand" />
          </div>
          <h1 className="text-4xl font-black tracking-tighter text-slate-900 uppercase">EduPro AI</h1>
          <p className="text-[10px] font-black text-brand uppercase tracking-[0.5em] mt-2">LPU Excellence Platform</p>
        </div>

        <AnimatePresence mode="wait">
          {step === 'login' ? (
            <motion.div
              key="login"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="bg-white p-8 sm:p-10 rounded-[40px] border border-slate-100 shadow-2xl space-y-6"
            >
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Welcome Back</h2>
                <p className="text-slate-400 font-bold text-sm">Sign in to access your placement squad.</p>
              </div>

              {/* Error Notice */}
              {authError && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "p-5 rounded-2xl text-xs space-y-3 border",
                    authError.isUnauthorizedDomain 
                      ? "bg-amber-50/80 border-amber-200 text-amber-900" 
                      : "bg-red-50/80 border-red-200 text-red-900"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-amber-600" />
                    <div className="space-y-1">
                      <p className="font-black uppercase tracking-wider text-[11px] text-amber-900">
                        {authError.isUnauthorizedDomain ? "Domain Not Authorized in Firebase" : "Sign In Notice"}
                      </p>
                      <p className="font-semibold text-slate-700 leading-relaxed">
                        {authError.message}
                      </p>
                    </div>
                  </div>

                  {authError.isUnauthorizedDomain && (
                    <div className="pt-2 border-t border-amber-200/60 space-y-2 text-[11px]">
                      <p className="text-slate-600 font-medium">
                        If you haven't linked your own Firebase project yet, click <strong>Quick Student Demo Access</strong> below to use the app immediately!
                      </p>
                      <p className="text-slate-600 font-medium">
                        Or to enable Google Auth in your own Firebase project, add this domain under <em>Authentication &gt; Settings &gt; Authorized domains</em>:
                      </p>
                      <div className="flex items-center gap-2">
                        <code className="bg-white px-2.5 py-1.5 rounded-lg border border-amber-200 font-mono font-bold text-slate-800 text-[10px] flex-1 truncate">
                          {authError.domain || 'localhost'}
                        </code>
                        <button
                          onClick={handleCopyDomain}
                          className="px-3 py-1.5 bg-slate-900 text-white rounded-lg font-bold text-[10px] flex items-center gap-1.5 hover:bg-brand transition-colors shrink-0"
                        >
                          {copiedDomain ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          {copiedDomain ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <a 
                        href="https://console.firebase.google.com" 
                        target="_blank" 
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[10px] font-bold text-brand hover:underline mt-1"
                      >
                        Open Firebase Console
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}

                  {authError.code === 'auth/popup-blocked' && (
                    <button
                      onClick={() => handleGoogleLogin(true)}
                      className="w-full py-2 bg-amber-600 text-white rounded-xl font-black text-[10px] uppercase tracking-wider hover:bg-amber-700 transition-all"
                    >
                      Use Full-Page Redirect Sign In
                    </button>
                  )}
                </motion.div>
              )}

              {/* Main Google Sign-in Button */}
              <button
                onClick={() => handleGoogleLogin(false)}
                disabled={isSigningIn}
                className="w-full flex items-center justify-center gap-4 py-5 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-brand transition-all shadow-xl hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
              >
                {isSigningIn ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <img src="https://www.google.com/favicon.ico" className="w-5 h-5 grayscale invert" alt="Google" />
                    Continue with Google
                  </>
                )}
              </button>

              {/* Alternative Quick Demo Login */}
              <div className="pt-2">
                <div className="flex items-center gap-4 text-slate-200 mb-4">
                  <div className="h-px bg-slate-100 flex-1" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Instant Access</span>
                  <div className="h-px bg-slate-100 flex-1" />
                </div>

                <button
                  type="button"
                  onClick={handleQuickDemoAccess}
                  className="w-full flex items-center justify-center gap-3 py-4 bg-orange-50/80 border border-orange-200/80 text-orange-950 rounded-2xl font-black text-xs uppercase tracking-[0.15em] hover:bg-brand hover:text-white hover:border-brand transition-all shadow-md group"
                >
                  <Zap className="w-4 h-4 text-brand group-hover:text-white transition-colors" />
                  Quick Student Demo Access
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <p className="text-[10px] text-slate-400 text-center font-bold mt-2">
                  Instant sign-in for testing, evaluations, and mock sessions.
                </p>
              </div>

              <div className="pt-2 flex items-center gap-4 text-slate-200">
                <div className="h-px bg-slate-100 flex-1" />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">Verified Access</span>
                <div className="h-px bg-slate-100 flex-1" />
              </div>

              <div className="grid grid-cols-3 gap-4">
                {[BookOpen, Target, Sparkles].map((Icon, i) => (
                  <div key={i} className="aspect-square rounded-2xl bg-slate-50 flex items-center justify-center border border-slate-100">
                    <Icon className="w-5 h-5 text-slate-400" />
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="profile"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-2xl space-y-8"
            >
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Complete Profile</h2>
                <p className="text-slate-400 font-bold text-sm">Tell us a bit more about your academic journey.</p>
              </div>

              <form onSubmit={handleProfileSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Full Name</label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-900 focus:ring-4 focus:ring-orange-50 outline-none transition-all"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Registration ID</label>
                  <input
                    required
                    type="text"
                    value={formData.registrationId}
                    onChange={(e) => setFormData({ ...formData, registrationId: e.target.value })}
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-900 focus:ring-4 focus:ring-orange-50 outline-none transition-all"
                    placeholder="e.g. 12215019"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Year</label>
                    <select
                      value={formData.year}
                      onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-900 focus:ring-4 focus:ring-orange-50 outline-none transition-all"
                    >
                      <option>1st</option>
                      <option>2nd</option>
                      <option>3rd</option>
                      <option>4th</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Branch</label>
                    <select
                      value={formData.branch}
                      onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-900 focus:ring-4 focus:ring-orange-50 outline-none transition-all"
                    >
                      <option>CSE</option>
                      <option>ECE</option>
                      <option>Mechanical</option>
                      <option>Civil</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSigningIn}
                  className="w-full flex items-center justify-center gap-4 py-5 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-brand transition-all shadow-xl hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                >
                  {isSigningIn ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      Enter Dashboard
                      <ChevronRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="text-center mt-12 text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">
          © 2026 EduPro AI • Lovely Professional University
        </p>
      </motion.div>
    </div>
  );
}
