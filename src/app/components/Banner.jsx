"use client";

import React from "react";
import { Button, Card } from "@heroui/react";

export default function AlumniDashboardBanner() {
  const services = [
    {
      title: "Job Circulars",
      description: "Explore curated, high-impact career opportunities and corporate roles tailored perfectly for fresh university talents."
    },
    {
      title: "Internships",
      description: "Kickstart your real-world professional journey with premium internship placements across top-tier industries."
    },
    {
      title: "Alumni Connect",
      description: "Bridge the gap with seasoned industry veterans. Unlock 1-on-1 career guidance and build strategic professional networks."
    },
    {
      title: "Events & Webinars",
      description: "Participate in exclusive skill development bootcamps, resume reviews, and leadership webinars hosted by alumni."
    }
  ];

  return (
    <div className="w-full bg-zinc-950">
      
      <div className="flex w-full items-center justify-center bg-black py-0 px-0">
        <Card className="w-full max-w-none min-h-[450px] grid grid-cols-1 md:grid-cols-12 overflow-hidden bg-zinc-950 border-none rounded-none relative">

          {/* LEFT COLUMN (Overview / Text) */}
          <div className="col-span-1 md:col-span-7 p-8 sm:p-16 flex flex-col justify-center gap-6 z-10 bg-zinc-950">
            <div className="max-w-xl">
              <span className="text-xs font-bold text-zinc-500 tracking-widest uppercase">
                INTRODUCING MENTORA
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mt-3 leading-tight tracking-tight">
                Where connection <br /> meets <span className="text-pink-700">opportunities</span>
              </h1>
              <p className="text-sm sm:text-base text-zinc-400 mt-4 leading-relaxed font-light">
                Mentora bridges the gap between ambitious students and experienced alumni. 
                Unlock powerful career guidance, build lasting professional networks, and discover 
                exclusive industry opportunities tailored just for you.
              </p>
            </div>
            
            {/* Bold White Divider Line */}
            <hr className="border-t-2 border-white/20 w-full max-w-xl" />
            
            <div className="mt-2">
              <Button 
                className="bg-pink-900 hover:bg-slate-600 text-white font-bold px-6 py-4 rounded-xl transition-all gap-2 text-base shadow-lg shadow-[#8398b7]/15"
              >
                Explore Mentora <span className="text-lg">➔</span>
              </Button>
            </div>
          </div>

          {/* RIGHT COLUMN (Picture) */}
          <div className="col-span-1 md:col-span-5 relative min-h-[300px] md:min-h-full">
            <img
              alt="People communicating and collaborating"
              className="absolute inset-0 h-full w-full object-cover object-center"
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-transparent to-transparent hidden md:block" />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent md:hidden" />
          </div>

        </Card>
      </div>

      <section className="w-full bg-zinc-950 py-20 px-4 sm:px-6 lg:px-8 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-12">
            {/* Solid White Title - No extra colors */}
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white">
              Our Smart Opportunities
            </h2>
            
            <div>
              <Button 
                className="bg-pink-900 hover:bg-slate-600 text-white font-bold px-5 py-4 rounded-full transition-all gap-2 text-xs uppercase tracking-wider shadow-md"
              >
                All Opportunities <span className="text-sm font-light">+</span>
              </Button>
            </div>
          </div>

          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div 
                key={index}
                className="p-8 flex flex-col justify-between items-start bg-pink-900 hover:bg-slate-600 rounded-xl shadow-lg border border-[#7752A3]/30 relative group hover:bg-[#7752A3] hover:-translate-y-1 transition-all duration-300 min-h-[260px]"
              >
                <div className="w-full">
                  {/* Title - Pure white font */}
                  <h3 className="text-lg font-bold text-white mb-3">
                    {service.title}
                  </h3>
                  {/* Description - Highly readable semi-transparent white text */}
                  <p className="text-sm text-white/95 leading-relaxed font-light mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Read More Interaction - All white */}
                <button className="text-xs font-semibold text-white/90 hover:text-white flex items-center gap-1.5 transition-colors mt-auto pt-2">
                  Read More <span className="text-sm font-light">+</span>
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}