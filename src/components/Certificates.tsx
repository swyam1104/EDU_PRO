import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { 
  Award, 
  Download, 
  Share2, 
  CheckCircle2, 
  ShieldCheck,
  GraduationCap
} from 'lucide-react';
import { cn } from '../lib/utils';
import { UserProfile } from '../types';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function Certificates({ user }: { user: UserProfile }) {
  const certificateRef = useRef<HTMLDivElement>(null);

  const downloadPDF = async () => {
    if (!certificateRef.current) return;
    const canvas = await html2canvas(certificateRef.current, {
      scale: 2,
      useCORS: true
    });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('l', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`LPU_Certificate_${user.name}.pdf`);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <div className="w-20 h-20 bg-slate-900 rounded-3xl flex items-center justify-center mx-auto shadow-2xl p-3 relative group">
          <div className="absolute inset-0 bg-rose-400/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <Award className="w-12 h-12 text-rose-500 relative z-10" />
        </div>
        <h1 className="text-4xl font-black text-slate-900 tracking-tight uppercase">Validator</h1>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mt-2">Your Personalized Credential Agent</p>
        <p className="max-w-2xl mx-auto text-lg text-slate-500 font-bold leading-relaxed tracking-tight">
          "I secure and verify your professional milestones. Every badge here is a testament to your readiness for the global stage."
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Certificate List */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass p-8 rounded-[40px] border border-white/40 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-400/5 rounded-full blur-3xl -z-10" />
            
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-8 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#F37021]" />
              Active Credentials
            </h3>
            <div className="space-y-4">
              {[
                { title: "Platform Registration", date: "Oct 20, 2026", status: "Verified" },
                { title: "DSA Fundamentals", date: "Oct 22, 2026", status: "Verified" },
              ].map((cert, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ x: 5 }}
                  className="p-5 rounded-2xl glass border border-white/40 flex items-center justify-between group cursor-pointer hover:bg-white transition-all shadow-sm"
                >
                  <div>
                    <div className="text-sm font-black text-slate-900 tracking-tight">{cert.title}</div>
                    <div className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">{cert.date}</div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="bg-[#F37021] p-8 rounded-[40px] text-white space-y-6 shadow-2xl shadow-orange-200 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl -z-10 group-hover:scale-110 transition-transform duration-700" />
            <Award className="w-12 h-12 text-white/50" />
            <div>
              <h4 className="font-black text-2xl tracking-tight">Unlock More!</h4>
              <p className="text-sm font-medium text-orange-50 leading-relaxed mt-2">Complete courses and assessments to earn industry-recognized certificates verified by LPU Placement Cell.</p>
            </div>
            <button className="w-full py-4 bg-white text-[#F37021] rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-orange-50 transition-all shadow-xl">
              Explore Courses
            </button>
          </div>
        </div>

        {/* Certificate Preview */}
        <div className="lg:col-span-2 space-y-8">
          <div className="glass p-6 rounded-[50px] border border-white/40 shadow-2xl relative">
            <div className="absolute inset-0 bg-mesh opacity-10 -z-10" />
            
            {/* The actual certificate to be captured */}
            <div 
              ref={certificateRef}
              className="aspect-[1.414/1] bg-white border-[16px] border-double border-[#F37021] p-16 relative overflow-hidden shadow-inner"
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#F37021] via-transparent to-transparent" />
                <div className="grid grid-cols-12 gap-6 p-6">
                  {Array.from({ length: 144 }).map((_, i) => (
                    <GraduationCap key={i} className="w-8 h-8 text-[#F37021]" />
                  ))}
                </div>
              </div>

              <div className="h-full border-4 border-[#F37021]/10 p-12 flex flex-col items-center justify-between text-center relative z-10">
                <div className="flex flex-col items-center gap-6">
                  <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-2xl rotate-3 p-2">
                    <GraduationCap className="w-12 h-12 text-[#F37021] -rotate-3" />
                  </div>
                  <div>
                    <div className="text-[#F37021] font-black text-3xl tracking-tighter uppercase leading-none">
                      Lovely Professional University
                    </div>
                    <div className="text-slate-400 text-[10px] font-black uppercase tracking-[0.4em] mt-3">
                      Placement & Training Cell
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="text-slate-400 text-base italic font-serif">This is to certify that</div>
                  <div className="text-6xl font-black text-slate-900 tracking-tighter border-b-4 border-slate-900 pb-4 px-16 inline-block">
                    {user.name}
                  </div>
                  <div className="text-slate-500 text-base max-w-lg mx-auto leading-relaxed font-medium">
                    has successfully completed the <b className="text-[#F37021]">Professional Platform Registration</b> and demonstrated excellence in initial skill assessment for B.Tech <b className="text-[#F37021]">{user.branch}</b>.
                  </div>
                </div>

                <div className="w-full flex justify-between items-end px-16">
                  <div className="text-left">
                    <div className="font-serif italic text-slate-900 text-2xl mb-2">Dr. Rajesh Singh</div>
                    <div className="w-40 h-1 bg-slate-900/10 mb-3" />
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Program Director</div>
                  </div>
                  <div className="w-32 h-32 border-8 border-[#F37021]/5 rounded-full flex items-center justify-center relative">
                    <div className="absolute inset-0 border-2 border-dashed border-[#F37021]/10 rounded-full animate-spin-slow" />
                    <div className="w-20 h-20 border-4 border-[#F37021]/10 rounded-full flex items-center justify-center">
                      <ShieldCheck className="w-10 h-10 text-[#F37021]/20" />
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-black text-slate-900 text-base mb-2">Oct 20, 2026</div>
                    <div className="w-40 h-1 bg-slate-900/10 mb-3" />
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Date of Issue</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-6">
            <button 
              onClick={downloadPDF}
              className="px-10 py-5 bg-[#F37021] text-white rounded-[24px] font-black text-sm uppercase tracking-widest hover:bg-orange-700 transition-all shadow-2xl shadow-orange-200 flex items-center gap-3 group"
            >
              <Download className="w-6 h-6 group-hover:translate-y-1 transition-transform" />
              Download PDF
            </button>
            <button className="px-10 py-5 glass border border-white/40 text-slate-700 rounded-[24px] font-black text-sm uppercase tracking-widest hover:bg-white transition-all flex items-center gap-3 shadow-xl">
              <Share2 className="w-6 h-6" />
              Share achievement
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
