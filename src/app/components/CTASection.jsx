"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-16 px-6 sm:px-8 lg:px-10 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[2.5rem] bg-gradient-to-r from-[#2E1065] via-[#4C1D95] to-[#7E22CE] p-10 sm:p-16 overflow-hidden shadow-2xl shadow-purple-900/20 border border-white/10 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-8"
        >
          <div className="relative z-10 max-w-xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-medium text-purple-200">
              <Sparkles size={14} />
              <span>Ready to transform your career?</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Join Mentora today & unlock infinite possibilities.
            </h2>
            <p className="text-xs sm:text-sm text-purple-100/80 leading-relaxed">
              Connect with faculty, guidance mentors, and top corporate alumni directly from your university network.
            </p>
          </div>

          <div className="relative z-10 shrink-0">
            <Link
              href="/auth/signup"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#2E1065] hover:bg-purple-50 font-bold rounded-full text-xs uppercase tracking-wider shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <span>Get Started Now</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}