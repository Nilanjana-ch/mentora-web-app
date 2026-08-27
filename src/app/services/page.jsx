"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Search,
  Send,
  ListChecks,
  FilePlus2,
  Users,
  BellRing,
  Handshake,
  Network,
  MailCheck,
} from "lucide-react";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const roleGroups = [
  {
    role: "For students",
    accent: "#9333EA",
    services: [
      { icon: Search, title: "Browse opportunities", text: "Research, internship, full-time, and project posts in one feed — filterable by department and work mode." },
      { icon: Send, title: "Show interest, or ask directly", text: "Apply to a specific post, or send a mentorship request straight to an alumnus with no post involved." },
      { icon: ListChecks, title: "Track every request", text: "One page shows the status of everything you've sent — pending, accepted, or rejected." },
    ],
  },
  {
    role: "For teachers",
    accent: "#7E22CE",
    services: [
      { icon: FilePlus2, title: "Post & manage projects", text: "Publish a research opening in minutes, and edit or close it the moment it's filled." },
      { icon: Users, title: "See who you supervise", text: "Every accepted student appears under their project automatically — no spreadsheet to keep updating." },
      { icon: BellRing, title: "A standing reminder", text: "A daily email lists exactly who you're supervising and on what, so nobody slips through." },
    ],
  },
  {
    role: "For alumni",
    accent: "#6B21A8",
    services: [
      { icon: Handshake, title: "Offer what you learned", text: "Post internships or roles at your company, open only to students who fit." },
      { icon: Network, title: "Be findable", text: "Students can browse the alumni network directly and reach out for guidance, without a post to anchor it." },
      { icon: MailCheck, title: "Reply on your terms", text: "Accept or decline a request in one click — nothing sits unanswered in an inbox." },
    ],
  },
];

export default function ServicesPage() {
  return (
    <div style={{ fontFamily: "'Fraunces', serif" }} className="bg-[#FAF5FF] min-h-screen overflow-hidden">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Source+Sans+3:wght@400;500&display=swap');
      `}</style>

      {/* HERO */}
      <section className="relative max-w-5xl mx-auto px-6 sm:px-10 pt-24 pb-16">
        <motion.div
          aria-hidden
          animate={{ rotate: 360 }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute -top-14 -left-14 w-64 h-64 rounded-full border border-[#9333EA]/15 hidden sm:block"
        />

        <motion.div variants={container} initial="hidden" animate="show" className="relative">
          <motion.p
            variants={fadeUp}
            className="text-xs uppercase tracking-[0.28em] text-[#9333EA] mb-4 font-semibold"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Services
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="text-4xl sm:text-6xl leading-[1.1] text-[#2E1065] font-medium max-w-3xl"
          >
            One platform, three different jobs to do.
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-6 text-base sm:text-lg text-[#5B21B6]/80 max-w-xl leading-relaxed"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            What Mentora does depends on which side of the desk you are on.
            Here what each role actually gets.
          </motion.p>
        </motion.div>
      </section>

      {/* ROLE GROUPS */}
      <section className="max-w-5xl mx-auto px-6 sm:px-10 pb-24 space-y-16">
        {roleGroups.map((group, gi) => (
          <motion.div
            key={group.role}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: group.accent }}
              />
              <h2
                className="text-xl sm:text-2xl font-medium"
                style={{ color: "#2E1065" }}
              >
                {group.role}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {group.services.map((service, si) => {
                const Icon = service.icon;
                return (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: si * 0.08 }}
                    whileHover={{ y: -4 }}
                    className="bg-white border border-[#E9D5FF] rounded-2xl p-6 flex flex-col gap-3 shadow-sm shadow-purple-900/5"
                  >
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: `${group.accent}15` }}
                    >
                      <Icon size={18} style={{ color: group.accent }} />
                    </div>
                    <h3 className="text-base font-medium text-[#2E1065]">
                      {service.title}
                    </h3>
                    <p
                      className="text-sm text-[#5B21B6]/80 leading-relaxed"
                      style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                    >
                      {service.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </section>

      {/* CLOSING CTA */}
      <section className="max-w-5xl mx-auto px-6 sm:px-10 pb-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="border-t border-[#E9D5FF] pt-14 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
        >
          <h2 className="text-2xl sm:text-3xl text-[#2E1065] font-medium max-w-md">
            Pick your side of the desk.
          </h2>
          <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className="shrink-0 w-fit">
            <Link
              href="/auth/signup"
              className="inline-block px-8 py-3.5 bg-[#9333EA] hover:bg-[#7E22CE] text-white text-sm font-medium rounded-full shadow-sm hover:shadow-md transition-all"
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