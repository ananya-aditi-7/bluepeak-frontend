"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { 
  Loader2, CheckCircle, ExternalLink, 
  Send, Trophy, Layout, Lock, Github 
} from "lucide-react";
import { SubmissionHistory } from "@/components/dashboard/SubmissionHistory";
import { CertificateCard } from "@/components/dashboard/CertificateCard";

function DashboardContent() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // DYNAMIC DATA
  const [tasks, setTasks] = useState<any[]>([]);
  const [activeWeek, setActiveWeek] = useState(1);
  const [repoUrl, setRepoUrl] = useState("");
  
  // Progress States
  const [allSubmissions, setAllSubmissions] = useState<any[]>([]);
  const [passedWeeks, setPassedWeeks] = useState<number[]>([]);
  const [reviewStatus, setReviewStatus] = useState<"idle" | "reviewing" | "completed" | "error">("idle");
  const [reviewReport, setReviewReport] = useState<any>(null);
  
  const searchParams = useSearchParams();
  const courseId = searchParams.get("course") || "starter"; 

  // Graduation Logic: Now compares passed count to the actual task count in the DB
  const isGraduated = tasks.length > 0 && passedWeeks.length >= tasks.length;

  useEffect(() => {
    async function initDashboard() {
      setLoading(true);
      
      const { data: { session } } = await supabase.auth.getSession();
      
      // Guest UUID matches the SQL entry
      const GUEST_UUID = "00000000-0000-0000-0000-000000000000";
      const currentUser = session?.user || { 
        id: GUEST_UUID, 
        user_metadata: { full_name: 'Guest Explorer' } 
      };
      setUser(currentUser);

      // 1. Fetch Dynamic Tasks for the current track
      const { data: fetchedTasks } = await supabase
        .from("tasks")
        .select("*")
        .eq("course_id", courseId)
        .order("week_number", { ascending: true });

      if (fetchedTasks) setTasks(fetchedTasks);

      // 2. Fetch Submission History
      const { data: pastData } = await supabase
        .from("submissions")
        .select("*")
        .eq("user_id", currentUser.id)
        .order("created_at", { ascending: false });

      if (pastData) {
        setAllSubmissions(pastData);
        const passed = Array.from(new Set(pastData.filter(s => s.passed).map(s => s.week_number))).sort();
        setPassedWeeks(passed);

        const latestForActive = pastData.find(s => s.week_number === activeWeek);
        if (latestForActive) {
          setReviewReport(latestForActive);
          setReviewStatus("completed");
          setRepoUrl(latestForActive.repo_url || "");
        } else {
          setReviewReport(null);
          setReviewStatus("idle");
          setRepoUrl("");
        }
      }
      setLoading(false);
    }
    initDashboard();
  }, [activeWeek, courseId]);

  async function handleVerify() {
    if (!repoUrl.includes("github.com")) return alert("Please enter a valid GitHub URL.");
    setReviewStatus("reviewing");
    
    // Simulate AI Audit Delay
    setTimeout(async () => {
      const currentTaskData = tasks.find(t => t.week_number === activeWeek);
      
      const mockReport = {
        user_id: user.id,
        week_number: activeWeek,
        repo_url: repoUrl,
        passed: true,
        score: 100,
        feedback: `Excellent! Step 0${activeWeek} for the ${courseId} track is officially verified.`
      };

      const { error } = await supabase.from("submissions").insert(mockReport);
      
      if (!error) {
        setReviewReport(mockReport);
        setReviewStatus("completed");
        setAllSubmissions(prev => [mockReport, ...prev]);
        if (!passedWeeks.includes(activeWeek)) {
          setPassedWeeks(prev => [...prev, activeWeek].sort());
        }
      } else {
        setReviewStatus("error");
        alert("Database error: " + error.message);
      }
    }, 1500);
  }

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <Loader2 className="animate-spin text-indigo-600" size={40} />
      <span className="ml-4 font-black text-slate-400 uppercase tracking-widest">Initialising Track...</span>
    </div>
  );

  // Fallback if course ID is wrong
  if (tasks.length === 0) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <h2 className="text-2xl font-black mb-4">Course Track "{courseId}" not found.</h2>
        <button onClick={() => window.location.href='/dashboard?course=starter'} className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold">Try Starter Track</button>
    </div>
  );

  const currentTask = tasks.find(t => t.week_number === activeWeek) || tasks[0];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Dynamic Sidebar */}
      <aside className="w-80 bg-white border-r p-8 flex flex-col sticky top-0 h-screen shadow-sm">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg"><Layout size={22} /></div>
          <div className="font-black text-2xl text-slate-900 italic tracking-tighter">BluePeak.</div>
        </div>
        
        <nav className="flex-1 space-y-3">
          {tasks.map((task) => {
            const wk = task.week_number;
            const isLocked = wk > 1 && !passedWeeks.includes(wk - 1);
            const isPassed = passedWeeks.includes(wk);
            
            return (
              <button 
                key={wk} 
                disabled={isLocked} 
                onClick={() => setActiveWeek(wk)} 
                className={`w-full flex items-center justify-between p-5 rounded-2xl font-bold transition-all ${
                  activeWeek === wk 
                  ? "bg-indigo-600 text-white shadow-xl shadow-indigo-200 translate-x-2" 
                  : isLocked ? "opacity-30 cursor-not-allowed" : "text-slate-400 hover:bg-slate-50"
                }`}
              >
                <span className="flex items-center gap-3">Step 0{wk}</span>
                {isPassed ? <CheckCircle size={18} className="text-green-400" /> : isLocked && <Lock size={16} />}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Content Area */}
      <main className="flex-1 p-16 overflow-y-auto">
        <header className="mb-12">
            <div className="text-indigo-600 font-bold text-sm mb-2 uppercase tracking-widest">{courseId} simulation</div>
            <h1 className="text-5xl font-black text-slate-900 tracking-tight leading-none">{currentTask?.title}</h1>
        </header>

        <CertificateCard isLocked={!isGraduated} userName={user?.user_metadata?.full_name || "Innovator"} />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-12 mt-12">
          <div className="xl:col-span-2 space-y-8">
            <div className="bg-white rounded-[3rem] p-12 border border-slate-100 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-indigo-600"></div>
              <h2 className="text-2xl font-black mb-6 text-slate-900 uppercase tracking-tighter">Task Brief</h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">{currentTask?.description}</p>
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 font-bold text-indigo-900">
                Objective: {currentTask?.objective}
              </div>
            </div>

            {reviewStatus === "completed" && (
              <div className="bg-white rounded-[3rem] p-12 border-2 border-green-100 shadow-xl animate-in zoom-in-95">
                 <h2 className="text-2xl font-black text-slate-900 mb-6 uppercase">Audit Status: Verified</h2>
                 <p className="bg-slate-50 p-8 rounded-3xl border border-slate-100 italic text-slate-700 font-medium leading-relaxed">
                    "{reviewReport?.feedback}"
                 </p>
              </div>
            )}

            <SubmissionHistory submissions={allSubmissions} />
          </div>

          <div className="xl:col-span-1">
            <div className="bg-slate-900 rounded-[3.5rem] p-10 text-white sticky top-12 shadow-2xl">
              <Send className="text-indigo-400 mb-8" size={32} />
              <h3 className="text-2xl font-bold mb-4 tracking-tight">Milestone Audit</h3>
              
              {reviewStatus === "reviewing" ? (
                <div className="text-center py-12">
                  <Loader2 className="animate-spin text-indigo-400 mx-auto mb-4" size={48} />
                  <p className="font-bold">AI Engine Auditing...</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <p className="text-slate-400 text-sm leading-relaxed font-medium">Paste GitHub repo URL for Step 0{activeWeek}.</p>
                  <input 
                    type="text" 
                    placeholder="https://github.com/..."
                    className="w-full bg-slate-800 p-5 rounded-2xl text-white outline-none focus:ring-2 ring-indigo-500 font-mono text-xs"
                    value={repoUrl}
                    onChange={(e) => setRepoUrl(e.target.value)}
                    disabled={reviewStatus === "completed"}
                  />
                  <button 
                    onClick={handleVerify} 
                    disabled={reviewStatus === "completed" || !repoUrl}
                    className="w-full bg-indigo-600 py-5 rounded-2xl font-black text-lg hover:bg-indigo-500 transition-all active:scale-[0.97] disabled:opacity-50"
                  >
                    {reviewStatus === "completed" ? "Verified" : "Run Audit"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function StudentDashboard() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-white"><Loader2 className="animate-spin text-indigo-600" size={40} /></div>}>
      <DashboardContent />
    </Suspense>
  );
}