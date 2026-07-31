"use client";

import React from "react";
import { Button } from "@heroui/react";
import { 
  Briefcase, 
  GraduationCap, 
  Users, 
  Calendar,
  ArrowUpRight,
  Plus
} from "lucide-react";

export default function HomeBanner() {
  const services = [
    {
      title: "Job Circulars",
      description: "Job issuers to computer and through one job circulars.",
      icon: Briefcase
    },
    {
      title: "Internships",
      description: "Complete studes of app; internships antiliancy internation.",
      icon: GraduationCap
    },
    {
      title: "Alumni Connect",
      description: "Unlocktor community and alumni connect about our eioerienced alumni.",
      icon: Users
    },
    {
      title: "Events & Webinars",
      description: "Events & Webinars events calendars for rtay and opportuniamhs.",
      icon: Calendar
    }
  ];

  return (
    <div className="w-full bg-[#f8f5fc] text-[#1e102a] min-h-screen py-12 px-6 sm:px-10 lg:px-16 relative overflow-hidden font-sans">
      
      {/* ----------------- ELEGANT BACKGROUND WAVES & GLOWS ----------------- */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Top-right floating glass sheets & blur */}
        <div className="absolute -top-20 -right-20 w-[650px] h-[650px] bg-gradient-to-br from-purple-200/50 via-purple-300/30 to-transparent rounded-[80px] rotate-[25deg] border border-white/60 blur-[1px]" />
        
        {/* Soft diagonal silk wave effects */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-[500px] bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-purple-300/30 via-purple-100/20 to-transparent pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-[700px] h-[350px] bg-gradient-to-r from-purple-200/40 via-indigo-100/30 to-transparent rounded-full blur-3xl rotate-[-10deg]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 space-y-16">
        
        {/* ----------------- HERO TOP SECTION ----------------- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8">
          
          {/* LEFT: Typography & CTA */}
          <div className="lg:col-span-6 space-y-7">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.8rem] font-serif tracking-tight leading-[1.08] text-[#1b0b2e]">
              WHERE CONNECTION <br />
              MEETS{" "}
              <span className="italic font-light text-transparent bg-clip-text bg-gradient-to-r from-[#9b72cf] via-[#c097ee] to-[#d8bbf7]">
                OPPORTUNITIES
              </span>
            </h1>

            <p className="text-[13px] sm:text-[14px] font-semibold tracking-wider text-[#3c2a52] uppercase max-w-lg leading-relaxed">
              Mentora bridges the gap between ambitious students and experienced alumni. 
              Unlock career guidance, build professional networks, and discover exclusive opportunities
            </p>

            <div className="pt-2">
              <Button 
                className="bg-gradient-to-r from-[#8155d5] via-[#9469e3] to-[#b38cf4] hover:opacity-95 text-white font-medium text-xs tracking-widest uppercase px-7 py-3.5 rounded-full shadow-lg shadow-purple-300/60 flex items-center gap-2"
              >
                <span>EXPLORE MENTORA</span>
                <ArrowUpRight size={15} />
              </Button>
            </div>
          </div>

          {/* RIGHT: Precise 3-Column Geometric Image Collage */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="grid grid-cols-3 gap-3.5 w-full max-w-[490px] h-[370px] relative">
              
              {/* Purple glow backdrop for images */}
              <div className="absolute -inset-6 bg-gradient-to-tr from-purple-300/40 via-purple-200/20 to-indigo-200/30 rounded-[3rem] blur-2xl -z-10" />

              {/* Column 1 */}
              <div className="flex flex-col gap-3.5">
                <div className="h-[38%] rounded-2xl bg-gradient-to-tr from-purple-200/70 to-purple-100/30 border border-white/80 shadow-sm" />
                <div className="h-[62%] rounded-2xl overflow-hidden border border-white/90 shadow-md relative group">
                  <img 
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop" 
                    alt="Mentorship" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-purple-900/10" />
                </div>
              </div>

              {/* Column 2 */}
              <div className="flex flex-col gap-3.5 pt-6">
                <div className="h-[65%] rounded-2xl overflow-hidden border border-white/90 shadow-md relative group">
                  <img 
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600&auto=format&fit=crop" 
                    alt="Collaboration" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-purple-900/10" />
                </div>
                <div className="h-[35%] rounded-2xl bg-gradient-to-b from-purple-300/60 to-purple-200/40 border border-white/80 shadow-sm" />
              </div>

              {/* Column 3 */}
              <div className="flex flex-col gap-3.5">
                <div className="h-[62%] rounded-2xl overflow-hidden border border-white/90 shadow-md relative group">
                  <img 
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop" 
                    alt="Discussion" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-purple-900/10" />
                </div>
                <div className="h-[38%] rounded-2xl bg-gradient-to-t from-purple-300/50 to-purple-100/30 border border-white/80 shadow-sm" />
              </div>

            </div>
          </div>

        </div>

        {/* ----------------- BOTTOM OPPORTUNITIES SECTION ----------------- */}
        <div className="bg-white/50 backdrop-blur-2xl border border-white/80 rounded-[2.5rem] p-8 sm:p-10 shadow-2xl shadow-purple-950/5">
          
          {/* Header Action Button */}
          <div className="flex justify-end mb-8">
            <Button 
              className="bg-white/80 hover:bg-white text-[#2a1740] border border-[#2a1740]/80 shadow-sm transition-all font-semibold px-6 py-2 rounded-full text-xs uppercase tracking-wider flex items-center gap-2"
            >
              <span>ALL OPPORTUNITIES</span>
              <Plus size={15} />
            </Button>
          </div>

          {/* Glowing Purple Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div 
                  key={index}
                  className="p-7 rounded-[2rem] bg-gradient-to-b from-[#f2ebfb] via-[#ebdcf8] to-[#f4eefc] border border-white/90 shadow-[0_4px_20px_rgba(155,114,207,0.08)] hover:shadow-[0_8px_25px_rgba(155,114,207,0.18)] transition-all duration-300 flex flex-col justify-between h-[240px] group"
                >
                  <div className="space-y-4">
                    {/* Soft Neon Glowing Icon Square */}
                    <div className="w-13 h-13 p-3 rounded-2xl bg-white/90 border border-purple-200/80 flex items-center justify-center text-[#7e53d4] shadow-[0_0_15px_rgba(167,123,238,0.3)] group-hover:scale-105 transition-transform">
                      <Icon size={24} />
                    </div>

                    <h3 className="text-xl font-serif font-bold text-[#1f1032]">
                      {service.title}
                    </h3>
                    
                    <p className="text-[12px] text-[#5d4c72] leading-relaxed font-normal">
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>

    </div>
  );
}