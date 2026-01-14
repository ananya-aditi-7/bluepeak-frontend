import { getInternships } from "@/lib/api";
import Link from "next/link";
import { CheckCircle2, ChevronLeft, ShieldCheck, Zap, Code } from "lucide-react";

export default async function DetailPage({ params }: { params: Promise<{ id: string }> }) {
  // 1. In modern Next.js, params must be awaited
  const { id } = await params;
  
  // 2. Fetch all internships from your FastAPI backend
  const data = await getInternships();

  // 3. Find the specific internship
  // We use .toLowerCase() or String() to ensure a perfect match
  const internship = data.find((i: any) => String(i.id) === String(id));

  // DEBUGGING: If it fails, this will show in your terminal (not browser)
  if (!internship) {
    console.log("Searching for ID:", id);
    console.log("Available IDs in DB:", data.map((d: any) => d.id));
    
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Internship Not Found</h1>
        <p className="text-slate-500 mb-8">The ID `{id}` does not match our records.</p>
        <Link href="/" className="text-indigo-600 font-bold hover:underline">
          Go back to Home
        </Link>
      </div>
    );
  }

  const steps = [
    { week: 1, title: "Architecture & Setup", desc: "Setting up Ubuntu environments and core services." },
    { week: 2, title: "Logic Implementation", desc: "Developing the primary business logic and API endpoints." },
    { week: 3, title: "Data & Persistence", desc: "Optimizing database queries and handling state." },
    { week: 4, title: "Deployment & Review", desc: "Pushing to cloud and final AI-led code audit." },
  ];

  return (
    <div className="min-h-screen bg-white">
      <nav className="p-6 border-b border-slate-50">
        <Link href="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-medium transition-colors">
          <ChevronLeft size={20} /> Back to Sprints
        </Link>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Left Column: Info */}
        <div className="lg:col-span-2">
          <div className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-sm font-bold mb-6">
            Simulation Program
          </div>
          <h1 className="text-5xl font-black text-slate-900 mb-6 leading-tight">{internship.title}</h1>
          <p className="text-xl text-slate-500 mb-12 leading-relaxed">{internship.description}</p>

          <h2 className="text-2xl font-bold mb-8 text-slate-900">What you will achieve</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            {internship.tech_stack?.map((tech: string) => (
              <div key={tech} className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <CheckCircle2 className="text-indigo-500" size={20} />
                <span className="font-semibold text-slate-700">{tech} Mastery</span>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold mb-8 text-slate-900">Weekly Milestones</h2>
          <div className="space-y-6">
            {steps.map((step) => (
              <div key={step.week} className="p-8 rounded-[2rem] border border-slate-100 hover:border-indigo-200 hover:bg-slate-50/50 transition-all group">
                <span className="text-indigo-600 font-bold text-sm uppercase tracking-widest">Week 0{step.week}</span>
                <h4 className="text-xl font-bold text-slate-800 mt-1">{step.title}</h4>
                <p className="text-slate-500 mt-2 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Sticky Enroll Card */}
        <div className="lg:col-span-1">
          <div className="sticky top-12 p-8 rounded-[2.5rem] bg-slate-900 text-white shadow-2xl shadow-indigo-100 border border-slate-800">
            <div className="mb-8 pb-8 border-b border-slate-800">
              <span className="text-slate-400 text-sm">Enrollment Fee</span>
              <div className="text-5xl font-black mt-1">₹{internship.fee_amount}</div>
            </div>

            <ul className="space-y-5 mb-10 text-sm text-slate-300">
              <li className="flex gap-4 items-center">
                <Zap size={20} className="text-indigo-400" /> 
                <span>Instant Repo Access</span>
              </li>
              <li className="flex gap-4 items-center">
                <ShieldCheck size={20} className="text-indigo-400" /> 
                <span>Verified Certificate</span>
              </li>
              <li className="flex gap-4 items-center">
                <Code size={20} className="text-indigo-400" /> 
                <span>24/7 AI Code Review</span>
              </li>
            </ul>

            <Link href={`/enroll/${internship.id}`} className="block">
              <button className="w-full bg-indigo-500 hover:bg-indigo-400 text-white py-5 rounded-2xl font-black transition-all active:scale-95 shadow-lg shadow-indigo-500/20">
                Join this Sprint
              </button>
            </Link>
            
            <p className="text-center text-[10px] text-slate-500 mt-6">
              100% Refundable if you aren't satisfied within 24 hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}