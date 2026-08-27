"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Sparkles, 
  GraduationCap, 
  Users, 
  Briefcase, 
  BookOpen, 
  Network,
  ArrowRight 
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export default function AboutPage() {
  return (
    <div className="w-full bg-[#FAF5FF] text-[#2E1065] min-h-screen font-sans selection:bg-purple-200 selection:text-purple-900">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;1,600&display=swap');
        
        body {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
        .font-serif-title {
          font-family: 'Playfair Display', serif;
        }
      `}</style>

      {/* ----------------- PAGE HEADER (WITH CREATE ACCOUNT CTA) ----------------- */}
      <header className="relative w-full border-b border-purple-100 bg-white/60 backdrop-blur-md py-14 px-6 sm:px-12 lg:px-16">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100/80 border border-purple-200">
              <Sparkles size={13} className="text-[#9333EA]" />
              <span className="text-[11px] font-bold tracking-widest text-[#9333EA] uppercase">
                About Mentora
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2E1065] tracking-tight leading-tight">
              A department does not end at{" "}
              <span className="font-serif-title italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#9333EA] to-[#7E22CE]">
                graduation.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-[#5B21B6]/80 leading-relaxed">
              Mentora keeps students, faculty, and alumni inside the same unified conversation long after the semester ends.
            </p>
          </div>

          {/* Top Header Get Started Button */}
          <div className="shrink-0">
            <Link
              href="/auth/signup"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-gradient-to-r from-[#9333EA] to-[#7E22CE] hover:from-[#7E22CE] hover:to-[#6B21A8] text-white text-sm font-semibold rounded-2xl shadow-lg shadow-purple-900/15 hover:shadow-purple-900/25 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
            >
              Get Started
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </header>

      {/* ----------------- MAIN CONTENT CONTAINER ----------------- */}
      <main className="max-w-6xl mx-auto px-6 sm:px-12 lg:px-16 py-14 space-y-16">
        
        {/* SECTION 1: INTERACTIVE TRIAD DIAGRAM CARD */}
        <section className="bg-white border border-purple-100 rounded-3xl p-8 sm:p-12 shadow-xl shadow-purple-900/5">
          <div className="text-center space-y-2 mb-8">
            <span className="text-xs uppercase tracking-[0.2em] text-[#9333EA] font-bold">
              The Framework
            </span>
            <h2 className="text-2xl font-bold text-[#2E1065]">
              How the Triad Connects
            </h2>
          </div>

          <div className="max-w-2xl mx-auto">
            <svg viewBox="0 0 640 360" className="w-full h-auto">
              <defs>
                <linearGradient id="lavenderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#9333EA" />
                  <stop offset="100%" stopColor="#7E22CE" />
                </linearGradient>
              </defs>

              {/* Connecting Lines */}
              <motion.line
                x1="320" y1="90" x2="150" y2="280"
                stroke="url(#lavenderGrad)" strokeWidth="2" strokeDasharray="4 4"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.7 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              />
              <motion.line
                x1="320" y1="90" x2="490" y2="280"
                stroke="url(#lavenderGrad)" strokeWidth="2" strokeDasharray="4 4"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.7 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              />
              <motion.line
                x1="185" y1="300" x2="455" y2="300"
                stroke="url(#lavenderGrad)" strokeWidth="2" strokeDasharray="4 4"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.7 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
              />

              {/* Action Pills */}
              <g>
                <rect x="155" y="165" width="105" height="24" rx="12" fill="#FAF5FF" stroke="#E9D5FF" />
                <text x="207" y="181" fontSize="11" fill="#7E22CE" fontWeight="600" textAnchor="middle">Supervises Projects</text>
              </g>
              <g>
                <rect x="380" y="165" width="110" height="24" rx="12" fill="#FAF5FF" stroke="#E9D5FF" />
                <text x="435" y="181" fontSize="11" fill="#7E22CE" fontWeight="600" textAnchor="middle">Proposes Research</text>
              </g>
              <g>
                <rect x="260" y="308" width="120" height="24" rx="12" fill="#FAF5FF" stroke="#E9D5FF" />
                <text x="320" y="324" fontSize="11" fill="#7E22CE" fontWeight="600" textAnchor="middle">Requests Mentorship</text>
              </g>

              {/* Faculty Node */}
              <g style={{ cursor: "default" }}>
                <circle cx="320" cy="80" r="44" fill="#FFFFFF" stroke="#9333EA" strokeWidth="2.5" />
                <text x="320" y="85" fontSize="14" fill="#2E1065" fontWeight="700" textAnchor="middle">Faculty</text>
              </g>

              {/* Student Node */}
              <g style={{ cursor: "default" }}>
                <circle cx="150" cy="295" r="44" fill="#FFFFFF" stroke="#7E22CE" strokeWidth="2.5" />
                <text x="150" y="300" fontSize="14" fill="#2E1065" fontWeight="700" textAnchor="middle">Student</text>
              </g>

              {/* Alumni Node */}
              <g style={{ cursor: "default" }}>
                <circle cx="490" cy="295" r="44" fill="#FFFFFF" stroke="#A855F7" strokeWidth="2.5" />
                <text x="490" y="300" fontSize="14" fill="#2E1065" fontWeight="700" textAnchor="middle">Alumni</text>
              </g>
            </svg>
          </div>
        </section>

        {/* SECTION 2: PURPOSE & DETAILS GRID */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <motion.div 
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="bg-white/70 border border-purple-100 rounded-2xl p-7 space-y-4"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-[#9333EA]">
              <BookOpen size={20} />
            </div>
            <h3 className="text-xl font-bold text-[#2E1065]">Why We Built Mentora</h3>
            <p className="text-sm text-[#5B21B6]/80 leading-relaxed">
              A faculty member loses track of project supervisions once emails pile up. An alumnus eager to give back gets stuck behind unread LinkedIn messages. A student with huge ambitions has no clear path to request guidance.
            </p>
          </motion.div>

          <motion.div 
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="bg-white/70 border border-purple-100 rounded-2xl p-7 space-y-4"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-[#9333EA]">
              <Network size={20} />
            </div>
            <h3 className="text-xl font-bold text-[#2E1065]">One Unified Hub</h3>
            <p className="text-sm text-[#5B21B6]/80 leading-relaxed">
              Mentora puts all three roles in one place: opportunities are posted once, interest is tracked transparently, and every accepted student remains visible on the mentor’s dashboard.
            </p>
          </motion.div>
        </section>

        {/* SECTION 3: KEY ROLES FEATURE LIST */}
        <section className="bg-white/80 border border-purple-100 rounded-3xl p-8 space-y-6">
          <h3 className="text-lg font-bold text-[#2E1065] border-b border-purple-100 pb-4">
            Designed for Every Stakeholder
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#9333EA]">
                <GraduationCap size={16} />
                <span>For Students</span>
              </div>
              <p className="text-xs text-[#5B21B6]/80 leading-relaxed">
                Direct access to verified alumni mentors, internal referral programs, and structured research guidance.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#9333EA]">
                <Users size={16} />
                <span>For Faculty</span>
              </div>
              <p className="text-xs text-[#5B21B6]/80 leading-relaxed">
                Streamlined tracking of student supervisions, research proposals, and academic milestone management.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#9333EA]">
                <Briefcase size={16} />
                <span>For Alumni</span>
              </div>
              <p className="text-xs text-[#5B21B6]/80 leading-relaxed">
                An efficient way to give back through targeted 1-on-1 sessions, talks, and referral opportunities.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 4: BOTTOM CTA BANNER */}
        <section className="bg-gradient-to-r from-[#2E1065] to-[#4C1D95] text-white rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xl shadow-purple-900/10">
          <div className="space-y-1">
            <h3 className="text-xl font-bold">Ready to get started?</h3>
            <p className="text-xs sm:text-sm text-purple-200/80">
              Create your account to unlock departmental mentorships and opportunities.
            </p>
          </div>
          <Link
            href="/auth/signup"
            className="inline-flex items-center justify-center gap-2 px-7 py-3 bg-white text-[#2E1065] hover:bg-purple-50 text-sm font-bold rounded-xl shadow transition-transform hover:scale-[1.02] active:scale-[0.98] shrink-0"
          >
            Create Account
            <ArrowRight size={16} />
          </Link>
        </section>

      </main>
    </div>
  );
}