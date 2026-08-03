"use client";

import React from "react";
import { 
  Briefcase, 
  GraduationCap, 
  Users, 
  Calendar,
  ArrowRight,
  Plus
} from "lucide-react";

export default function HomeBanner() {
  const services = [
    {
      title: "Job Circulars",
      description: "Explore verified job openings and career listings tailored for fresh graduates.",
      icon: Briefcase
    },
    {
      title: "Internships",
      description: "Gain real-world experience through structured internship programs across top industries.",
      icon: GraduationCap
    },
    {
      title: "Alumni Connect",
      description: "Unlock direct mentorship opportunities with our active network of experienced alumni.",
      icon: Users
    },
    {
      title: "Events & Webinars",
      description: "Stay ahead with exclusive workshops, industry seminars, and networking sessions.",
      icon: Calendar
    }
  ];

  return (
    <div className="w-full bg-[#FAF5FF] text-[#2E1065] font-sans overflow-hidden">
      {/* ----------------- TOP HERO SECTION ----------------- */}
      <section className="relative w-full border-b border-purple-100 min-h-[580px] lg:min-h-[640px] flex items-center">
        
        {/* Full-width Background Image */}
        <div className="absolute inset-0 w-full h-full">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop" 
            alt="Students working together" 
            className="w-full h-full object-cover object-center"
          />

          {/* Left-to-Right Lavender Fade Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF5FF] via-[#FAF5FF]/90 to-[#FAF5FF]/20 lg:w-[70%]" />
          
          {/* Mobile Top/Bottom Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAF5FF] via-[#FAF5FF]/40 to-transparent lg:hidden" />
        </div>

        {/* Content Box */}
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 items-center relative z-10">
          
          {/* LEFT COLUMN: Text Content */}
          <div className="lg:col-span-7 px-6 sm:px-12 lg:px-16 py-12 lg:py-20 space-y-6">
            {/* Top Tagline */}
            <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-[#A855F7] uppercase">
              INTRODUCING MENTORA
            </span>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-bold tracking-tight leading-[1.1] text-[#2E1065]">
              Where connection <br />
              meets{" "}
              <span className="text-[#9333EA] font-semibold italic">
                opportunities
              </span>
            </h1>

            {/* Description */}
            <p className="text-sm sm:text-base text-[#5B21B6]/90 leading-relaxed max-w-xl font-normal pt-1">
              Mentora bridges the gap between ambitious students and experienced alumni. 
              Unlock powerful career guidance, build lasting professional networks, and 
              discover exclusive industry opportunities tailored just for you.
            </p>

            {/* Divider */}
            <div className="w-full max-w-md border-t border-purple-200 my-6" />

            {/* CTA Button */}
            <div className="pt-2">
              <button 
                className="bg-[#9333EA] hover:bg-[#7E22CE] text-white font-semibold text-sm px-7 py-3.5 rounded-xl transition-all duration-300 flex items-center gap-2 shadow-lg shadow-purple-300/50"
              >
                <span>Explore Mentora</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* ----------------- BOTTOM OPPORTUNITIES SECTION ----------------- */}
      <section className="relative w-full py-16 px-6 sm:px-12 lg:px-16 max-w-7xl mx-auto">
        
        {/* Soft Ambient Lavender Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-purple-300/30 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 bg-white/80 backdrop-blur-xl border border-purple-100 rounded-[2.5rem] p-8 sm:p-10 shadow-xl shadow-purple-900/5">
          
          {/* Header Action Row */}
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#2E1065]">
              Explore Services
            </h2>
            <button 
              className="bg-purple-50 hover:bg-purple-100 text-[#7E22CE] border border-purple-200 shadow-sm transition-all font-semibold px-5 py-2 rounded-full text-xs uppercase tracking-wider flex items-center gap-2"
            >
              <span>ALL OPPORTUNITIES</span>
              <Plus size={15} />
            </button>
          </div>

          {/* 4 Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div 
                  key={index}
                  className="p-7 rounded-[2rem] bg-purple-50/50 border border-purple-100/80 hover:border-purple-300 hover:bg-white transition-all duration-300 flex flex-col justify-between h-[240px] group shadow-sm hover:shadow-md"
                >
                  <div className="space-y-4">
                    {/* Icon Square */}
                    <div className="w-12 h-12 rounded-2xl bg-purple-100 border border-purple-200 flex items-center justify-center text-[#9333EA] group-hover:bg-[#9333EA] group-hover:text-white group-hover:scale-105 transition-all">
                      <Icon size={22} />
                    </div>

                    <h3 className="text-lg font-bold text-[#2E1065] tracking-tight">
                      {service.title}
                    </h3>
                    
                    <p className="text-xs text-[#5B21B6]/80 leading-relaxed font-normal">
                      {service.description}
                    </p>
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