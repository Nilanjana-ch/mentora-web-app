"use client";

import React from "react";
import { 
  Briefcase, 
  GraduationCap, 
  Users, 
  Calendar,
  ArrowRight,
  Plus,
  Sparkles,
  Zap,
  CheckCircle2,
  FileCheck
} from "lucide-react";

export default function HomeBanner() {
  const services = [
    {
      title: "1-on-1 Mentorship",
      description: "Book direct video sessions with alumni at top tech & corporate firms.",
      icon: Users,
      badge: "Popular",
      badgeIcon: Zap,
      actionText: "Find Mentor"
    },
    {
      title: "Alumni Referrals",
      description: "Bypass application queues with direct internal alumni referrals.",
      icon: Briefcase,
      badge: "Verified",
      badgeIcon: CheckCircle2,
      actionText: "Browse Jobs"
    },
    {
      title: "CV & Prep Audits",
      description: "Get line-by-line resume reviews and mock interview prep from seniors.",
      icon: FileCheck,
      badge: "1-on-1 Prep",
      badgeIcon: GraduationCap,
      actionText: "Submit CV"
    },
    {
      title: "Exclusive Events",
      description: "Join live Q&As, salary panels, and campus networking sessions.",
      icon: Calendar,
      badge: "Live Sessions",
      badgeIcon: Sparkles,
      actionText: "Join Events"
    }
  ];

  return (
    <div className="w-full bg-[#FAF5FF] text-[#2E1065] font-sans overflow-hidden">
      {/* ----------------- TOP HERO SECTION ----------------- */}
      <section className="relative w-full border-b border-purple-100 min-h-[540px] lg:min-h-[580px] flex items-center">
        
        {/* Full-width Background Image & Gradient Overlays */}
        <div className="absolute inset-0 w-full h-full">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop" 
            alt="Students working together" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF5FF] via-[#FAF5FF]/90 to-[#FAF5FF]/20 lg:w-[70%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAF5FF] via-[#FAF5FF]/40 to-transparent lg:hidden" />
        </div>

        {/* Content Container */}
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 items-center relative z-10">
          <div className="lg:col-span-7 px-6 sm:px-12 lg:px-16 py-10 lg:py-16 space-y-5">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100/80 border border-purple-200 backdrop-blur-md">
              <Sparkles size={14} className="text-[#9333EA]" />
              <span className="text-xs font-bold tracking-widest text-[#9333EA] uppercase">
                INTRODUCING MENTORA
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.1] text-[#2E1065]">
              Where connection <br />
              meets{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9333EA] via-[#A855F7] to-[#7E22CE] italic font-serif">
                opportunities
              </span>
            </h1>

            {/* Description */}
            <p className="text-sm sm:text-base text-[#5B21B6]/90 leading-relaxed max-w-xl font-normal pt-1">
              Mentora bridges the gap between ambitious students and experienced alumni. 
              Unlock powerful career guidance, build lasting professional networks, and discover exclusive opportunities.
            </p>

            {/* Divider */}
            <div className="w-full max-w-md border-t border-purple-200/80 my-5" />

            {/* CTA Button */}
            <div>
              <button 
                type="button"
                className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-[#9333EA] to-[#7E22CE] hover:from-[#7E22CE] hover:to-[#6B21A8] text-white font-semibold text-sm px-7 py-3.5 rounded-2xl transition-all duration-300 shadow-xl shadow-purple-500/25 hover:shadow-purple-500/40 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer overflow-hidden"
              >
                <span className="relative z-10">Explore Mentora</span>
                <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------- COMPACT SINGLE-ROW CARDS SECTION ----------------- */}
     
    </div>
  );
}