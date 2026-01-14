import { supabase } from "@/lib/supabase";
import { CheckCircle, ShieldCheck, User, Calendar, BookOpen } from "lucide-react";

// In Next.js 15+, params is a Promise
export default async function VerifyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const { data: cert } = await supabase
    .from("certificates")
    .select("*, profiles(full_name)")
    .eq("cert_hash", id)
    .single();

  if (!cert) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center p-12 bg-white rounded-[2rem] shadow-xl border border-red-100">
          <p className="text-red-500 font-black text-xl">Invalid Certificate</p>
          <p className="text-slate-500 mt-2">The credential ID provided does not exist in our records.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="bg-white max-w-2xl w-full rounded-[3rem] p-12 shadow-2xl border-4 border-indigo-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 -rotate-12 translate-x-10 -translate-y-10">
          <ShieldCheck size={200} />
        </div>
        
        <div className="flex items-center gap-2 text-indigo-600 font-bold mb-8 relative z-10">
          <CheckCircle size={20} /> Verified BluePeak Credential
        </div>

        <h1 className="text-4xl font-black text-slate-900 mb-2 relative z-10 tracking-tight">Certificate of Completion</h1>
        <p className="text-slate-500 mb-12 italic relative z-10">Issued by BluePeak Professional Labs</p>

        <div className="space-y-8 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600"><User /></div>
            <div>
              <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Intern Name</p>
              <p className="text-xl font-bold text-slate-900">{cert.profiles?.full_name || "Verified Intern"}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600"><BookOpen /></div>
            <div>
              <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Specialization</p>
              <p className="text-xl font-bold text-slate-900">AI Simulation Engineering</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600"><Calendar /></div>
            <div>
              <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Issue Date</p>
              <p className="text-xl font-bold text-slate-900">{new Date(cert.issued_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-100 flex justify-between items-center relative z-10">
          <div>
            <p className="text-[10px] text-slate-400 font-mono uppercase tracking-tighter">Credential ID</p>
            <p className="text-xs font-mono font-bold">{cert.cert_hash}</p>
          </div>
          <div className="bg-slate-900 text-white px-5 py-2 rounded-xl text-[10px] font-black italic tracking-widest shadow-lg">AUTHENTIC</div>
        </div>
      </div>
    </div>
  );
}