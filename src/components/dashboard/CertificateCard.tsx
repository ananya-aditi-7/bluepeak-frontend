"use client";

import { Award, Download, Lock, ShieldCheck, ExternalLink, Linkedin } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

interface CertificateProps {
  isLocked: boolean;
  userName: string;
  certHash?: string;
  courseName?: string;
}

export function CertificateCard({ 
  isLocked, 
  userName, 
  certHash = "BP-VERIFY-2026",
  courseName = "Technical Portfolio Simulation" 
}: CertificateProps) {
  
  const verificationUrl = `https://bluepeak.com/verify/${certHash}`;

  const handleLinkedInShare = () => {
    const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(verificationUrl)}`;
    window.open(shareUrl, '_blank', 'width=600,height=600');
  };

  return (
    <div className={`mt-12 transition-all relative rounded-[2.5rem] printable-certificate ${
      isLocked 
      ? "bg-slate-50 border-2 border-dashed border-slate-200 p-12 text-center" 
      : "bg-white border-[16px] border-slate-100 shadow-2xl p-1"
    }`}>
      
      {isLocked ? (
        /* --- LOCKED STATE UI --- */
        <div className="flex flex-col items-center justify-center py-10">
          <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center mb-6 text-slate-400">
            <Lock size={32} />
          </div>
          <h3 className="text-xl font-black text-slate-400 uppercase tracking-widest">Credential Locked</h3>
          <p className="text-slate-400 text-sm mt-2 max-w-xs mx-auto">
            Complete all track milestones to generate your verified certificate.
          </p>
        </div>
      ) : (
        /* --- UNLOCKED PROFESSIONAL CERTIFICATE --- */
        <div className="border-[1px] border-slate-200 rounded-[2rem] p-10 md:p-16 relative bg-white overflow-hidden w-full h-full flex flex-col justify-between">
          
          {/* Background Watermark Logo */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
            <ShieldCheck size={500} />
          </div>

          <div className="relative z-10 flex flex-col h-full justify-between">
            {/* 1. Header with Brand & Actions */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                  <ShieldCheck size={32} />
                </div>
                <div>
                  <h4 className="font-black text-slate-900 text-2xl tracking-tighter italic leading-none">BluePeak.</h4>
                  <p className="text-[10px] text-indigo-600 font-black uppercase tracking-[0.2em] mt-1">Industry Simulation Authority</p>
                </div>
              </div>

              {/* Action Buttons: Class "no-print" ensures these disappear in the PDF */}
              <div className="flex gap-3 no-print">
                <button 
                  onClick={handleLinkedInShare}
                  className="flex items-center gap-2 px-5 py-3 bg-[#0077b5] text-white rounded-xl font-bold text-xs hover:bg-[#005582] transition-all shadow-md active:scale-95"
                >
                  <Linkedin size={16} fill="currentColor" /> Share
                </button>
                <button 
                  onClick={() => window.print()}
                  className="flex items-center gap-2 px-5 py-3 bg-slate-900 text-white rounded-xl font-bold text-xs hover:bg-slate-800 transition-all shadow-md active:scale-95"
                >
                  <Download size={16} /> Print / Save PDF
                </button>
              </div>
            </div>

            {/* 2. Main Diploma Content */}
            <div className="text-center md:text-left space-y-6">
              <h2 className="text-sm uppercase tracking-[0.5em] text-slate-400 font-black">Official Certificate of Completion</h2>
              
              <div className="space-y-1">
                <p className="text-slate-500 font-medium text-xl italic leading-none">This is to officially certify that</p>
                <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight capitalize border-b-8 border-indigo-50 inline-block pb-1">
                  {userName}
                </h1>
              </div>

              <p className="text-slate-600 font-medium text-xl leading-relaxed max-w-2xl">
                Has successfully demonstrated technical proficiency in the <span className="text-indigo-600 font-black">{courseName}</span> by completing all performance audits and implementation milestones.
              </p>
            </div>

            {/* 3. Footer: Seal, QR, and Metadata */}
            <div className="mt-10 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center md:items-end gap-10">
              
              <div className="space-y-6 text-center md:text-left">
                <div className="flex flex-col md:flex-row gap-8">
                  <div>
                    <p className="text-[10px] uppercase font-black text-slate-300 tracking-widest mb-1">Credential ID</p>
                    <p className="text-sm font-mono font-bold text-slate-700 uppercase tracking-tighter">{certHash}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-black text-slate-300 tracking-widest mb-1">Date Issued</p>
                    <p className="text-sm font-mono font-bold text-slate-700">Jan 14, 2026</p>
                  </div>
                </div>
                <div className="text-xs font-mono text-indigo-600 font-bold tracking-tight">
                  Verified at bluepeak.com/verify
                </div>
              </div>

              {/* Gold Seal & QR */}
              <div className="flex items-center gap-8">
                {/* Official Gold Seal Decoration */}
                <div className="relative w-36 h-36 flex items-center justify-center">
                  <div className="absolute inset-0 bg-amber-100 rounded-full opacity-40"></div>
                  <div className="absolute inset-2 border-2 border-dashed border-amber-400 rounded-full"></div>
                  <div className="relative z-10 flex flex-col items-center text-amber-600">
                    <Award size={44} fill="currentColor" />
                    <span className="text-[8px] font-black uppercase tracking-widest mt-1 leading-none">Official</span>
                    <span className="text-[10px] font-black uppercase tracking-tighter text-amber-700">Verified</span>
                  </div>
                  {/* Seal Ribbons */}
                  <div className="absolute -bottom-2 bg-amber-500 h-10 w-4 left-13 rounded-b-sm shadow-sm"></div>
                  <div className="absolute -bottom-2 bg-amber-600 h-8 w-4 left-17 rounded-b-sm shadow-sm"></div>
                </div>

                {/* Secure QR Code */}
                <div className="flex flex-col items-center">
                  <div className="p-2 bg-white rounded-xl shadow-lg border border-slate-100">
                    <QRCodeSVG value={verificationUrl} size={80} />
                  </div>
                  <p className="text-[8px] mt-2 font-black uppercase text-slate-400 tracking-tighter">Scan to Verify</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}