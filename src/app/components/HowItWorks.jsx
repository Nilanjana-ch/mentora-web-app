"use client";

import React from "react";
import { motion } from "framer-motion";
import { UserPlus, Search, Rocket } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    step: "01",
    title: "Create Profile",
    description: "Sign up and set up your academic & skills profile to stand out to alumni and mentors.",
  },
  {
    icon: Search,
    step: "02",
    title: "Explore Opportunities",
    description: "Browse curated research labs, internships, and mentorship slots tailored to your career goals.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Connect & Grow",
    description: "Apply directly, book 1-on-1 sessions, and fast-track your academic and professional journey.",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative py-20 px-6 sm:px-8 lg:px-10 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16 space-y-3"
        >
          <p className="text-xs uppercase tracking-[0.28em] text-purple-600 dark:text-purple-400 font-semibold">
            Simple Process
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl text-foreground font-bold tracking-tight">
            How Mentora Works
          </h2>
          <p className="text-sm text-muted-foreground">
            Get connected with top alumni and secure opportunities in just three simple steps.
          </p>
        </motion.div>

        {/* Cards Grid with Staggered Scroll-up Animation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ y: -8 }}
                className="relative p-8 rounded-[2rem] bg-gradient-to-br from-[#2E1065] via-[#4C1D95] to-[#7E22CE] text-white shadow-xl shadow-purple-900/15 border border-white/10 flex flex-col justify-between group transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-purple-200 group-hover:bg-white group-hover:text-[#7E22CE] transition-all">
                    <Icon size={24} />
                  </div>
                  <span className="text-3xl font-extrabold text-white/20 group-hover:text-white/40 transition-colors">
                    {item.step}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs text-purple-100/80 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
