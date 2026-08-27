"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function AboutPage() {
  return (
    <div style={{ fontFamily: "'Fraunces', serif" }} className="bg-[#F7F3EA] min-h-screen overflow-hidden">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Source+Sans+3:wght@400;500&display=swap');
      `}</style>

      {/* HERO */}
      <section className="relative max-w-5xl mx-auto px-6 sm:px-10 pt-24 pb-20">
        {/* ambient brass ring, drifts slowly */}
        <motion.div
          aria-hidden
          animate={{ rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute -top-16 -right-10 w-72 h-72 rounded-full border border-[#A8823D]/15 hidden sm:block"
        />
        <motion.div
          aria-hidden
          animate={{ rotate: -360 }}
          transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute -top-6 -right-2 w-52 h-52 rounded-full border border-[#7A2E2E]/10 hidden sm:block"
        />

        <motion.div variants={container} initial="hidden" animate="show" className="relative">
          <motion.p
            variants={fadeUp}
            className="text-xs uppercase tracking-[0.28em] text-[#8A7A55] mb-4"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            About Mentora
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="text-4xl sm:text-6xl leading-[1.1] text-[#1A2B45] font-medium max-w-3xl"
          >
            A department does not end at graduation.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 text-base sm:text-lg text-[#4A5568] max-w-xl leading-relaxed"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Mentora keeps students, teachers, and alumni inside the same
            conversation — long after the semester ends.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap gap-4"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/auth/signup"
                className="inline-block px-7 py-3 bg-[#1A2B45] text-[#F7F3EA] text-sm font-medium rounded-full shadow-sm hover:shadow-md transition-shadow"
              >
                Join Mentora
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              {/* <Link
                href="/all-Opportunities"
                className="inline-block px-7 py-3 border border-[#1A2B45]/25 text-[#1A2B45] text-sm font-medium rounded-full hover:bg-[#1A2B45]/5 transition-colors"
              >
                See open opportunities
              </Link> */}
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* SIGNATURE: THE TRIAD DIAGRAM */}
      <section className="max-w-5xl mx-auto px-6 sm:px-10 pb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white/50 border border-[#1A2B45]/10 rounded-2xl p-8 sm:p-14"
        >
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-[0.24em] text-[#8A7A55] mb-8 text-center"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            How the triad connects
          </motion.p>

          <svg viewBox="0 0 640 360" className="w-full h-auto max-w-2xl mx-auto">
            {/* Connecting lines — draw in on scroll */}
            <motion.line
              x1="320" y1="90" x2="150" y2="280"
              stroke="#C9B98C" strokeWidth="1.2"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2, ease: "easeInOut" }}
            />
            <motion.line
              x1="320" y1="90" x2="490" y2="280"
              stroke="#C9B98C" strokeWidth="1.2"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.4, ease: "easeInOut" }}
            />
            <motion.line
              x1="185" y1="300" x2="455" y2="300"
              stroke="#C9B98C" strokeWidth="1.2"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.6, ease: "easeInOut" }}
            />

            {/* Edge labels — fade in after their line */}
            <motion.text
              x="200" y="180" fontSize="12" fill="#5C6E52" fontFamily="'Source Sans 3', sans-serif" textAnchor="middle"
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              transition={{ delay: 1.0, duration: 0.5 }}
            >
              supervises projects  
            </motion.text>
            <motion.text
              x="440" y="180" fontSize="12" fill="#7A2E2E" fontFamily="'Source Sans 3', sans-serif" textAnchor="middle"
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              transition={{ delay: 1.2, duration: 0.5 }}
            >
                proposes research
            </motion.text>
            <motion.text
              x="320" y="320" fontSize="12" fill="#A8823D" fontFamily="'Source Sans 3', sans-serif" textAnchor="middle"
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              transition={{ delay: 1.4, duration: 0.5 }}
            >
              requests mentorship
            </motion.text>

            {/* Teacher node */}
            <motion.g
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0 }}
              whileHover={{ scale: 1.06 }}
              style={{ transformOrigin: "320px 70px", cursor: "default" }}
            >
              <circle cx="320" cy="70" r="42" fill="#F7F3EA" stroke="#5C6E52" strokeWidth="1.5" />
              <text x="320" y="75" fontSize="15" fill="#1A2B45" fontFamily="'Fraunces', serif" textAnchor="middle">Teacher</text>
            </motion.g>

            {/* Student node */}
            <motion.g
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              whileHover={{ scale: 1.06 }}
              style={{ transformOrigin: "150px 300px", cursor: "default" }}
            >
              <circle cx="150" cy="300" r="42" fill="#F7F3EA" stroke="#A8823D" strokeWidth="1.5" />
              <text x="150" y="305" fontSize="15" fill="#1A2B45" fontFamily="'Fraunces', serif" textAnchor="middle">Student</text>
            </motion.g>

            {/* Alumni node */}
            <motion.g
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ scale: 1.06 }}
              style={{ transformOrigin: "490px 300px", cursor: "default" }}
            >
              <circle cx="490" cy="300" r="42" fill="#F7F3EA" stroke="#7A2E2E" strokeWidth="1.5" />
              <text x="490" y="305" fontSize="15" fill="#1A2B45" fontFamily="'Fraunces', serif" textAnchor="middle">Alumni</text>
            </motion.g>
          </svg>
        </motion.div>
      </section>

      {/* MISSION */}
      <section className="max-w-5xl mx-auto px-6 sm:px-10 pb-24 grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs uppercase tracking-[0.24em] text-[#8A7A55] mb-3" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
            Why we built this
          </p>
          <h2 className="text-2xl sm:text-3xl text-[#1A2B45] font-medium leading-snug">
            Three roles, one thread — instead of three disconnected inboxes.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-4 text-[#4A5568] text-base leading-relaxed"
          style={{ fontFamily: "'Source Sans 3', sans-serif" }}
        >
          <p>
            A teacher loses track of which students they are actually supervising
            once a research thread moves past the first email. An alumnus wants
            to give back, but has no way to reach students beyond a LinkedIn
            message that goes unanswered. A student has a question about a
            career path and no idea who to ask.
          </p>
          <p>
            Mentora puts all three in one place: opportunities posted once,
            interest tracked in the open, and every accepted student visible on
            the mentors own dashboard — not buried in an inbox.
          </p>
        </motion.div>
      </section>

      {/* CLOSING CTA */}
      <section className="max-w-5xl mx-auto px-6 sm:px-10 pb-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="border-t border-[#1A2B45]/15 pt-14 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
        >
          <h2 className="text-2xl sm:text-3xl text-[#1A2B45] font-medium max-w-md">
            Find your people in the department.
          </h2>
          <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className="shrink-0 w-fit">
            <Link
              href="/auth/signup"
              className="inline-block px-8 py-3.5 bg-[#1A2B45] text-[#F7F3EA] text-sm font-medium rounded-full shadow-sm hover:shadow-md transition-shadow"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              Join Mentora
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}