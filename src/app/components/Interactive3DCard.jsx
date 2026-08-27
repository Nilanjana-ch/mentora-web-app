"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Sparkles, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function Interactive3DCard() {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section className="relative py-20 px-6 sm:px-8 lg:px-10 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        {/* LEFT SIDE: Scroll Fade-Up */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6 text-left"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 dark:bg-purple-900/40 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={14} className="animate-pulse text-purple-600 dark:text-purple-400" />
            <span>Interactive Mentorship</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
            Connect with World-Class Mentors in Real-Time
          </h2>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl font-normal">
            Mentora bridges the gap between ambitious students and experienced alumni. Gain direct guidance, portfolio audits, and insider referrals to elevate your tech career.
          </p>

          <div className="space-y-3 pt-2">
            {[
              "1-on-1 Personalized Guidance & Resume Review",
              "Direct Access to Alumni from Top Tech Firms",
              "Verified Research & Internship Opportunities",
            ].map((text, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-purple-600 dark:text-purple-400 shrink-0" />
                <span className="text-xs sm:text-sm text-foreground/80 font-medium">{text}</span>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <Link
              href="/all-opportunities"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-[#2E1065] via-[#4C1D95] to-[#7E22CE] text-white font-bold rounded-full text-xs uppercase tracking-wider shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <span>Explore Mentors</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </motion.div>

        {/* RIGHT SIDE: 3D Card Scroll Entry */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center lg:justify-end perspective-1000"
        >
          <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateY,
              rotateX,
              transformStyle: "preserve-3d",
            }}
            className="relative w-full max-w-[380px] sm:max-w-[400px] h-[460px] rounded-[2.5rem] bg-gradient-to-br from-[#2E1065] via-[#4C1D95] to-[#7E22CE] p-6 text-white shadow-2xl shadow-purple-900/30 border border-white/20 cursor-pointer group flex flex-col justify-between"
          >
            <div 
              style={{ transform: "translateZ(-30px)" }} 
              className="absolute -top-10 -left-10 w-48 h-48 bg-purple-400/30 rounded-full blur-3xl pointer-events-none" 
            />

            <div style={{ transform: "translateZ(40px)" }} className="flex justify-between items-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-medium text-purple-200">
                <Sparkles size={13} className="text-yellow-300 animate-pulse" />
                Featured Mentor
              </span>
              <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20 group-hover:bg-white group-hover:text-[#2E1065] transition-colors">
                <ArrowUpRight size={16} />
              </div>
            </div>

            <div 
              style={{ transform: "translateZ(75px)" }} 
              className="relative h-52 w-full rounded-2xl overflow-hidden shadow-2xl border border-white/20 my-4 bg-purple-950/50 shrink-0"
            >
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
                alt="3D Interactive Mentor"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2E1065]/80 via-transparent to-transparent" />
            </div>

            <div style={{ transform: "translateZ(50px)" }} className="space-y-1.5">
              <h3 className="text-xl font-bold tracking-tight text-white">
                Alex Morgan
              </h3>
              <p className="text-xs text-purple-200/90 font-medium">
                Senior AI Researcher & Ex-Google Lead
              </p>
              <p className="text-[11px] text-purple-100/70 leading-relaxed font-normal line-clamp-2">
                Offering 1-on-1 mentorship sessions for CSE students focusing on Deep Learning and Career Audits.
              </p>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}