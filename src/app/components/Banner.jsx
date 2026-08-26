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
      <section className="relative w-full py-12 px-6 sm:px-12 lg:px-16 max-w-7xl mx-auto">
        
        {/* Ambient Purple Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[250px] bg-purple-400/20 blur-[140px] rounded-full pointer-events-none" />

        <div className="relative z-10 bg-white/40 backdrop-blur-3xl border border-white/80 rounded-[2.5rem] p-6 sm:p-8 shadow-[0_20px_50px_rgba(46,16,101,0.06)]">
          
          {/* Header Row */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#2E1065]">
              Mentora Features
            </h2>
            <button 
              type="button"
              className="bg-white/80 hover:bg-white text-[#7E22CE] border border-purple-200/80 shadow-sm transition-all font-semibold px-4 py-2 rounded-full text-xs uppercase tracking-wider flex items-center gap-1.5 backdrop-blur-md cursor-pointer hover:shadow-md"
            >
              <span>Explore All</span>
              <Plus size={14} />
            </button>
          </div>

          {/* 4 CARDS - EXACTLY ONE ROW (lg:grid-cols-4) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((item, index) => {
              const Icon = item.icon;
              const BadgeIcon = item.badgeIcon;

              return (
                <div 
                  key={index}
                  className="relative p-5 rounded-[2rem] bg-gradient-to-br from-[#2E1065] via-[#4C1D95] to-[#7E22CE] text-white shadow-lg shadow-purple-900/15 flex flex-col justify-between h-[220px] group overflow-hidden cursor-pointer hover:shadow-xl hover:shadow-purple-900/30 hover:-translate-y-1.5 transition-all duration-300"
                >
                  {/* Subtle Background Glow Orb */}
                  <div className="absolute -right-8 -bottom-8 w-36 h-36 bg-purple-400/20 rounded-full blur-2xl group-hover:bg-purple-400/35 transition-all pointer-events-none" />
                  
                  {/* Top Bar: Icon + Badge */}
                  <div className="flex justify-between items-start relative z-10">
                    <div className="w-11 h-11 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-purple-200 group-hover:scale-105 group-hover:bg-white group-hover:text-[#9333EA] transition-all duration-300">
                      <Icon size={22} />
                    </div>

                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[10px] font-medium text-purple-200">
                      <BadgeIcon size={11} className="text-purple-300" />
                      {item.badge}
                    </span>
                  </div>

                  {/* Center Content */}
                  <div className="relative z-10 space-y-1">
                    <h3 className="text-base font-bold tracking-tight text-white group-hover:translate-x-0.5 transition-transform">
                      {item.title}
                    </h3>
                    <p className="text-xs text-purple-100/80 leading-snug font-normal line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom Action Hint */}
                  <div className="flex items-center text-[11px] font-semibold text-purple-200 group-hover:text-white transition-colors gap-1 relative z-10">
                    <span>{item.actionText}</span>
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>
    </div>
  );
}