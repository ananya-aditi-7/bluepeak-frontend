"use client";

import Link from "next/link";
import { Zap, Code, Terminal, Figma, ArrowRight } from "lucide-react";

const courses = [
  {
    id: "starter",
    title: "Starter Track",
    description: "The simplest way to start. Set up your GitHub and create your first professional documentation.",
    fee: "Free",
    tags: ["GitHub", "Markdown"],
    icon: <Zap className="text-amber-500" />,
    color: "bg-amber-50"
  },
  {
    id: "web-dev",
    title: "Web Development Essentials",
    description: "Build a modern responsive portfolio and a task management app using HTML, CSS, and JavaScript.",
    fee: "₹199",
    tags: ["HTML5", "CSS3", "JavaScript"],
    icon: <Code className="text-indigo-500" />,
    color: "bg-indigo-50"
  },
  {
    id: "python-auto",
    title: "Python Automation Basics",
    description: "Learn to automate repetitive tasks, scrape web data, and handle Excel files using Python.",
    fee: "₹249",
    tags: ["Python", "Selenium", "Pandas"],
    icon: <Terminal className="text-emerald-500" />,
    color: "bg-emerald-50"
  },
  {
    id: "ui-ux",
    title: "UI/UX Design Fundamentals",
    description: "Master Figma basics and design a professional mobile app prototype from scratch.",
    fee: "₹149",
    tags: ["Figma", "Prototyping", "Research"],
    icon: <Figma className="text-rose-500" />,
    color: "bg-rose-50"
  }
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-24 px-6 text-center max-w-4xl mx-auto">
        <div className="inline-block px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full text-sm font-bold mb-6">
          Now accepting Cohort 2026
        </div>
        <h1 className="text-6xl font-black text-slate-900 mb-6 tracking-tight">
          Master Tech via <span className="text-indigo-600">Simulations.</span>
        </h1>
        <p className="text-xl text-slate-500 font-medium leading-relaxed">
          The most efficient way to build a professional GitHub portfolio. <br />
          Real stacks. Instant AI feedback.
        </p>
      </section>

      {/* Dynamic Course Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course) => (
            <div key={course.id} className="group border border-slate-100 rounded-[2.5rem] p-8 hover:shadow-2xl hover:shadow-indigo-100 transition-all duration-500 flex flex-col h-full">
              <div className={`w-14 h-14 ${course.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                {course.icon}
              </div>
              
              <div className="flex-1">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-2xl font-black text-slate-900">{course.fee}</span>
                </div>
                
                <h3 className="text-xl font-black text-slate-900 mb-3">{course.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6 font-medium">
                  {course.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {course.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-slate-50 text-slate-400 text-[10px] font-bold uppercase tracking-wider rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <Link 
                href={`/dashboard?course=${course.id}`}
                className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-center flex items-center justify-center gap-2 group-hover:bg-indigo-600 transition-colors"
              >
                Explore Syllabus <ArrowRight size={18} />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}