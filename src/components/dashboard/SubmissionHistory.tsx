"use client";

import { Clock, CheckCircle, XCircle, ExternalLink } from "lucide-react";

export function SubmissionHistory({ submissions }: { submissions: any[] }) {
  if (submissions.length === 0) return null;

  return (
    <div className="mt-12 bg-white rounded-[3rem] p-10 border border-slate-200 shadow-sm">
      <div className="flex items-center gap-3 mb-8">
        <Clock className="text-indigo-600" size={24} />
        <h2 className="text-2xl font-black text-slate-900">Submission History</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-slate-400 text-xs uppercase tracking-widest border-b border-slate-100">
              <th className="pb-4 font-black">Week</th>
              <th className="pb-4 font-black">Score</th>
              <th className="pb-4 font-black">Status</th>
              <th className="pb-4 font-black">Date</th>
              <th className="pb-4 font-black">Repo</th>
            </tr>
          </thead>
          <tbody className="text-slate-600">
            {submissions.map((sub, index) => (
              <tr key={sub.id || index} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                <td className="py-4 font-bold text-slate-900">Wk 0{sub.week_number}</td>
                <td className="py-4">
                  <span className={`font-black ${sub.score >= 60 ? 'text-green-600' : 'text-amber-600'}`}>
                    {sub.score}%
                  </span>
                </td>
                <td className="py-4">
                  {sub.passed ? (
                    <span className="flex items-center gap-1 text-green-500 text-xs font-bold">
                      <CheckCircle size={14} /> Passed
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                      <XCircle size={14} /> Refactor
                    </span>
                  )}
                </td>
                <td className="py-4 text-sm text-slate-400">
                  {new Date(sub.created_at).toLocaleDateString()}
                </td>
                <td className="py-4">
                  <a href={sub.repo_url} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800 transition-colors">
                    <ExternalLink size={16} />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}