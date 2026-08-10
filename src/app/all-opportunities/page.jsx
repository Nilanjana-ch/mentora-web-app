"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
  RotateCcw,
  Sparkles,
  Filter,
  GraduationCap,
  BookOpen,
  ArrowUpRight,
} from "lucide-react";
import { getAllPosts } from "../../lib/api/post";

const categoryLabels = {
  "research-lab": "Research Lab",
  internship: "Internship",
  "full-time": "Full-time Role",
  project: "Project Collaboration",
};

const getInitials = (name = "") =>
  name
    .trim()
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase() || "OP";

export default function AllOpportunities() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 6;

  const [filters, setFilters] = useState({
    category: "",
    workMode: "",
    sortBy: "",
  });

  useEffect(() => {
    let isMounted = true;
    getAllPosts()
      .then((data) => {
        if (isMounted) setPosts(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error("Failed to fetch opportunities:", err);
        if (isMounted) setPosts([]);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleReset = () => {
    setFilters({ category: "", workMode: "", sortBy: "" });
    setCurrentPage(1);
  };

  const filtered = useMemo(() => {
    return posts
      .filter((p) => {
        if (filters.category && p.category !== filters.category) return false;
        if (filters.workMode && p.workMode !== filters.workMode) return false;
        return true;
      })
      .sort((a, b) => {
        if (filters.sortBy === "deadline") {
          const dateA = a.deadline ? new Date(a.deadline).getTime() : Infinity;
          const dateB = b.deadline ? new Date(b.deadline).getTime() : Infinity;
          return dateA - dateB;
        }
        if (filters.sortBy === "newest") {
          const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          return dateB - dateA;
        }
        return 0;
      });
  }, [posts, filters]);

  const totalPages = Math.max(Math.ceil(filtered.length / perPage), 1);

  const paginated = useMemo(() => {
    return filtered.slice((currentPage - 1) * perPage, currentPage * perPage);
  }, [filtered, currentPage, perPage]);

  return (
    <div className="relative min-h-screen text-slate-800 font-sans pb-24 overflow-hidden bg-slate-100/70">
      {/* ---------------- EDUCATIONAL BACKGROUND LAYERS ---------------- */}
      
      {/* 1. Enhanced Architectural / University Campus Image Tint */}
      <div 
        className="fixed inset-0 bg-cover bg-center bg-no-repeat opacity-18 pointer-events-none mix-blend-multiply"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop')`,
        }}
      />

      {/* 2. Enhanced Educational Dot Grid Pattern Overlay */}
      <div className="fixed inset-0 bg-[radial-gradient(#a855f7_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-50 pointer-events-none" />

      {/* 3. High Visibility Vibrant Lavender & Soft Indigo Glowing Orbs */}
      <div className="fixed top-[-5%] left-[-10%] w-[650px] h-[650px] bg-purple-400/40 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed top-[35%] right-[-10%] w-[550px] h-[550px] bg-indigo-300/50 rounded-full blur-[130px] pointer-events-none" />
      <div className="fixed bottom-[-10%] left-[15%] w-[650px] h-[650px] bg-violet-300/45 rounded-full blur-[140px] pointer-events-none" />

      {/* ---------------- HERO HEADER ---------------- */}
      <div className="relative z-10 pt-16 pb-12 border-b border-purple-200/60 bg-gradient-to-b from-purple-100/60 via-white/40 to-transparent backdrop-blur-xs">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100/90 text-purple-800 text-xs font-bold mb-4 border border-purple-200 shadow-sm"
          >
            <GraduationCap size={16} className="text-purple-600" />
            <span>Academic & Opportunity Portal</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight"
          >
            Discover Opportunities
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-sm md:text-base mt-3 max-w-xl mx-auto font-normal leading-relaxed"
          >
            Connect with top research labs, internships, and project collaborations handpicked for your growth.
          </motion.p>
        </div>
      </div>

      {/* ---------------- FILTER BAR ---------------- */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 -mt-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white/80 backdrop-blur-xl border border-purple-200/80 rounded-2xl p-4 shadow-xl shadow-purple-900/5"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-extrabold text-purple-950 uppercase tracking-wider px-1">
              <Filter size={15} className="text-purple-600" /> Filter By
            </div>

            <div className="flex flex-wrap flex-1 gap-3">
              <select
                value={filters.category}
                onChange={(e) => {
                  setFilters((prev) => ({ ...prev, category: e.target.value }));
                  setCurrentPage(1);
                }}
                className="bg-purple-50/50 border border-purple-200/70 rounded-xl px-3.5 h-10 text-sm text-slate-700 outline-none flex-1 min-w-[160px] cursor-pointer hover:border-purple-400 focus:border-purple-600 focus:bg-white transition-all font-semibold"
              >
                <option value="">All Categories</option>
                <option value="research-lab">Research Lab</option>
                <option value="internship">Internship</option>
                <option value="full-time">Full-time Role</option>
                <option value="project">Project Collaboration</option>
              </select>

              <select
                value={filters.workMode}
                onChange={(e) => {
                  setFilters((prev) => ({ ...prev, workMode: e.target.value }));
                  setCurrentPage(1);
                }}
                className="bg-purple-50/50 border border-purple-200/70 rounded-xl px-3.5 h-10 text-sm text-slate-700 outline-none flex-1 min-w-[140px] cursor-pointer hover:border-purple-400 focus:border-purple-600 focus:bg-white transition-all font-semibold"
              >
                <option value="">Work Mode</option>
                <option value="remote">Remote</option>
                <option value="hybrid">Hybrid</option>
                <option value="on-site">On-site</option>
              </select>

              <select
                value={filters.sortBy}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, sortBy: e.target.value }))
                }
                className="bg-purple-50/50 border border-purple-200/70 rounded-xl px-3.5 h-10 text-sm text-slate-700 outline-none flex-1 min-w-[150px] cursor-pointer hover:border-purple-400 focus:border-purple-600 focus:bg-white transition-all font-semibold"
              >
                <option value="">Sort By</option>
                <option value="newest">Newest First</option>
                <option value="deadline">Deadline (Soonest)</option>
              </select>

              {(filters.category || filters.workMode || filters.sortBy) && (
                <button
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-1.5 border border-purple-200 bg-purple-100/60 hover:bg-purple-200/60 text-purple-800 text-xs font-bold px-4 h-10 rounded-xl transition-all shadow-xs cursor-pointer"
                >
                  <RotateCcw size={14} /> Reset
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* ---------------- CARDS SECTION ---------------- */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 pt-10">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-28 gap-3">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
              className="w-10 h-10 border-3 border-purple-200 border-t-purple-600 rounded-full shadow-md"
            />
            <p className="text-xs text-purple-700 font-bold tracking-wide">
              Loading opportunities...
            </p>
          </div>
        ) : paginated.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20 bg-white/90 backdrop-blur-xl rounded-3xl border border-purple-100 shadow-xl p-8 max-w-lg mx-auto"
          >
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-inner">
              <BookOpen size={22} />
            </div>
            <h3 className="text-base font-bold text-slate-900">No Opportunities Found</h3>
            <p className="text-xs text-slate-500 mt-1">We could not find any opportunities matching your selected filters.</p>
            <button
              onClick={handleReset}
              className="mt-5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition-all shadow-md shadow-purple-600/20 cursor-pointer"
            >
              Reset Filters
            </button>
          </motion.div>
        ) : (
          <motion.div
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { staggerChildren: 0.08 } },
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {paginated.map((post) => (
                <motion.div
                  key={post._id}
                  layout
                  variants={{
                    hidden: { opacity: 0, y: 25 },
                    show: { opacity: 1, y: 0 },
                  }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="bg-white/90 backdrop-blur-md border border-purple-100/90 rounded-2xl overflow-hidden flex flex-col shadow-lg shadow-purple-900/5 hover:shadow-2xl hover:shadow-purple-500/15 hover:border-purple-300 transition-all duration-300 group relative"
                >
                  {/* Subtle Card Accent Line */}
                  <div className="h-1 w-full bg-gradient-to-r from-purple-400 via-indigo-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Author Header */}
                  <div className="flex items-center gap-3 p-4 pb-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 text-white flex items-center justify-center text-xs font-black shrink-0 shadow-md shadow-purple-500/20 border border-white">
                      {getInitials(post.authorName)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-slate-900 truncate">
                        {post.authorName || "Anonymous Posting"}
                      </p>
                      <p className="text-[11px] font-semibold text-purple-600 truncate">
                        {post.authorRole === "teacher" ? "Faculty" : "Alumni"} · Opportunity
                      </p>
                    </div>
                  </div>

                  {/* Cover Image */}
                  {post.coverImage && (
                    <div className="h-40 w-full overflow-hidden bg-purple-50 relative border-y border-purple-100/60">
                      <motion.img
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.4 }}
                        src={post.coverImage}
                        alt={post.title || "Opportunity cover"}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="p-4 flex flex-col gap-3 flex-1">
                    {/* Category Pill Tag */}
                    <span className="w-fit text-[10px] font-extrabold uppercase tracking-wider text-purple-700 bg-purple-100/70 border border-purple-200/80 px-2.5 py-1 rounded-md shadow-2xs">
                      {categoryLabels[post.category] || post.category || "General"}
                    </span>

                    {/* Title & Organization */}
                    <div>
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-purple-700 transition-colors leading-snug line-clamp-1">
                        {post.title}
                      </h3>
                      {post.organization && (
                        <p className="text-xs font-semibold text-slate-500 mt-0.5">
                          {post.organization}
                        </p>
                      )}
                    </div>

                    {/* Description */}
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed font-normal">
                      {post.description}
                    </p>

                    {/* Skills Badges */}
                    {Array.isArray(post.skills) && post.skills.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {post.skills.slice(0, 3).map((skill) => (
                          <span
                            key={skill}
                            className="text-[10px] bg-purple-50/70 text-slate-700 border border-purple-100 px-2 py-0.5 rounded-md font-semibold"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Location & Deadline */}
                    <div className="flex items-center justify-between text-[11px] text-slate-500 pt-3 border-t border-purple-100/70 mt-auto">
                      <span className="flex items-center gap-1 font-semibold capitalize">
                        <MapPin size={13} className="text-purple-600 shrink-0" />
                        {post.location || post.workMode || "Flexible"}
                      </span>
                      {post.deadline && (
                        <span className="flex items-center gap-1 text-slate-500 font-semibold">
                          <Calendar size={13} className="text-purple-600 shrink-0" />
                          {post.deadline}
                        </span>
                      )}
                    </div>

                    {/* Action Row */}
                    <div className="flex gap-2 pt-2">
                      <Link
                        href={`/all-opportunities/${post._id}`}
                        className="flex-1 text-center border border-purple-200 text-purple-800 bg-purple-50/70 hover:bg-purple-100 text-xs font-bold py-2 rounded-xl transition-all flex items-center justify-center gap-1"
                      >
                        Details <ArrowUpRight size={13} />
                      </Link>
                      <button className="flex-1 bg-slate-900 hover:bg-purple-900 text-white text-xs font-bold py-2 rounded-xl transition-all shadow-md shadow-slate-900/10 cursor-pointer">
                        Interested
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* ---------------- PAGINATION CONTROLS ---------------- */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-12">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="w-9 h-9 flex items-center justify-center rounded-xl border border-purple-200 bg-white text-slate-700 hover:bg-purple-50 disabled:opacity-40 disabled:hover:bg-white transition shadow-sm cursor-pointer"
              aria-label="Previous Page"
            >
              <ChevronLeft size={16} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-9 h-9 rounded-xl text-xs font-bold transition shadow-sm cursor-pointer ${
                  currentPage === page
                    ? "bg-purple-600 text-white shadow-purple-600/30"
                    : "bg-white border border-purple-200 text-slate-700 hover:bg-purple-50"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="w-9 h-9 flex items-center justify-center rounded-xl border border-purple-200 bg-white text-slate-700 hover:bg-purple-50 disabled:opacity-40 disabled:hover:bg-white transition shadow-sm cursor-pointer"
              aria-label="Next Page"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}