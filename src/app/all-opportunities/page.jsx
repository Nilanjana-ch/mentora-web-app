"use client";

import {
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Sparkles,
  Filter,
  RotateCcw,
  Building2,
  ArrowUpRight,
} from "lucide-react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { getAllPosts } from "../../lib/api/post";

const categoryLabels = {
  "research-lab": "Research Lab",
  internship: "Internship",
  "full-time": "Full-time Role",
  project: "Project Collaboration",
};

const getInitials = (name = "") =>
  name
    .split(" ")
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
    getAllPosts()
      .then((data) => setPosts(data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleReset = () => {
    setFilters({ category: "", workMode: "", sortBy: "" });
    setCurrentPage(1);
  };

  const filtered = posts
    .filter((p) => {
      if (filters.category && p.category !== filters.category) return false;
      if (filters.workMode && p.workMode !== filters.workMode) return false;
      return true;
    })
    .sort((a, b) => {
      if (filters.sortBy === "deadline" && a.deadline && b.deadline)
        return new Date(a.deadline) - new Date(b.deadline);
      if (filters.sortBy === "newest" && a.createdAt && b.createdAt)
        return new Date(b.createdAt) - new Date(a.createdAt);
      return 0;
    });

  const totalPages = Math.max(Math.ceil(filtered.length / perPage), 1);
  const paginated = filtered.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50/40 via-background to-purple-50/20 py-8 px-4 sm:px-6 lg:px-8">
      {/* Background Ambient Glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl opacity-60" />
        <div className="absolute top-1/3 -left-40 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl opacity-50" />
      </div>

      {/* Hero / Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-6xl mx-auto mb-8 text-center sm:text-left"
      >
        {/* <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-100/80 text-purple-700 text-xs font-semibold tracking-wide uppercase mb-3 border border-purple-200/50 shadow-sm">
          
          <span></span>
        </div> */}
        <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
          Explore <span className="bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent">Opportunities</span>
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base mt-1 max-w-2xl">
          Connect with research labs, internships, projects, and full-time positions curated by faculty and alumni.
        </p>
      </motion.div>

      {/* Glassmorphic Filter Bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="max-w-6xl mx-auto mb-10"
      >
        <div className="bg-card/80 backdrop-blur-md border border-purple-100/80 shadow-lg shadow-purple-500/5 rounded-2xl p-4 sm:p-5">
          <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-purple-900/70 uppercase tracking-wider">
            <Filter className="w-3.5 h-3.5 text-purple-600" />
            <span>Filter Opportunities</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            <div className="relative">
              <select
                value={filters.category}
                onChange={(e) => {
                  setFilters({ ...filters, category: e.target.value });
                  setCurrentPage(1);
                }}
                className="w-full h-11 px-3.5 text-sm rounded-xl border border-purple-200/80 bg-purple-50/30 text-foreground outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all cursor-pointer font-medium appearance-none"
              >
                <option value="">All Categories</option>
                <option value="research-lab">Research Lab</option>
                <option value="internship">Internship</option>
                <option value="full-time">Full-time Role</option>
                <option value="project">Project Collaboration</option>
              </select>
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground text-xs">▼</span>
            </div>

            <div className="relative">
              <select
                value={filters.workMode}
                onChange={(e) => {
                  setFilters({ ...filters, workMode: e.target.value });
                  setCurrentPage(1);
                }}
                className="w-full h-11 px-3.5 text-sm rounded-xl border border-purple-200/80 bg-purple-50/30 text-foreground outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all cursor-pointer font-medium appearance-none"
              >
                <option value="">All Work Modes</option>
                <option value="remote">Remote</option>
                <option value="hybrid">Hybrid</option>
                <option value="on-site">On-site</option>
              </select>
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground text-xs">▼</span>
            </div>

            <div className="relative">
              <select
                value={filters.sortBy}
                onChange={(e) =>
                  setFilters({ ...filters, sortBy: e.target.value })
                }
                className="w-full h-11 px-3.5 text-sm rounded-xl border border-purple-200/80 bg-purple-50/30 text-foreground outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all cursor-pointer font-medium appearance-none"
              >
                <option value="">Sort By</option>
                <option value="newest">Newest First</option>
                <option value="deadline">Deadline (Soonest)</option>
              </select>
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground text-xs">▼</span>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleReset}
              className="h-11 px-4 text-sm font-semibold rounded-xl border border-purple-200 text-purple-700 bg-purple-50/50 hover:bg-purple-100/70 hover:text-purple-800 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset Filters</span>
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Main Grid Content */}
      <div className="max-w-6xl mx-auto min-h-[400px]">
        {loading ? (
          <div className="flex flex-col justify-center items-center py-28 gap-3">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
              className="w-10 h-10 border-3 border-purple-200 border-t-purple-600 rounded-full"
            />
            <p className="text-sm font-medium text-purple-700/80">Fetching opportunities...</p>
          </div>
        ) : paginated.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20 bg-card/60 backdrop-blur-sm rounded-2xl border border-purple-100 p-8 max-w-md mx-auto shadow-sm"
          >
            <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-inner">
              <Briefcase className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">No opportunities found</h3>
            <p className="text-sm text-muted-foreground mt-1">Try resetting your filters or check back later for new postings.</p>
            <button
              onClick={handleReset}
              className="mt-5 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold rounded-xl shadow-md transition"
            >
              Clear Filters
            </button>
          </motion.div>
        ) : (
          <motion.div
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.08 },
              },
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {paginated.map((post) => (
                <motion.div
                  key={post._id}
                  layout
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0 },
                  }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="group relative bg-card rounded-2xl border border-purple-100/90 hover:border-purple-300 shadow-md hover:shadow-xl hover:shadow-purple-500/10 transition-all flex flex-col overflow-hidden"
                >
                  {/* Subtle Top Gradient Line */}
                  <div className="h-1 w-full bg-gradient-to-r from-purple-500 via-indigo-500 to-purple-400 opacity-80 group-hover:opacity-100 transition-opacity" />

                  {/* Author Header */}
                  <div className="flex items-center gap-3 p-4 pb-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-500 text-white flex items-center justify-center text-xs font-bold shrink-0 shadow-md shadow-purple-500/20">
                      {getInitials(post.authorName)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-foreground truncate group-hover:text-purple-700 transition-colors">
                        {post.authorName || "Anonymous Poster"}
                      </p>
                      <p className="text-xs text-muted-foreground truncate flex items-center gap-1">
                        <span>{post.authorRole === "teacher" ? "Teacher" : "Alumni"}</span>
                        <span>•</span>
                        <span className="text-purple-600/80 font-medium">New Post</span>
                      </p>
                    </div>
                  </div>

                  {/* Cover Image */}
                  {post.coverImage && (
                    <div className="h-44 w-full overflow-hidden bg-purple-50/50 relative">
                      <motion.img
                        whileHover={{ scale: 1.06 }}
                        transition={{ duration: 0.5 }}
                        src={post.coverImage}
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                    </div>
                  )}

                  {/* Card Content Body */}
                  <div className="p-5 flex flex-col gap-3.5 flex-1">
                    {/* Category Tag */}
                    <span className="w-fit text-[11px] font-semibold text-purple-700 bg-purple-100/80 border border-purple-200/60 px-2.5 py-1 rounded-lg tracking-wide uppercase">
                      {categoryLabels[post.category] || post.category}
                    </span>

                    {/* Title & Organization */}
                    <div>
                      <h3 className="text-base font-bold text-foreground group-hover:text-purple-900 transition-colors line-clamp-1">
                        {post.title}
                      </h3>
                      {post.organization && (
                        <p className="text-xs font-medium text-purple-600/90 flex items-center gap-1 mt-0.5">
                          <Building2 className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{post.organization}</span>
                        </p>
                      )}
                    </div>

                    {/* Description */}
                    <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                      {post.description || "No detailed description provided for this opportunity."}
                    </p>

                    {/* Skill Tags */}
                    {post.skills && post.skills.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {post.skills.slice(0, 3).map((skill) => (
                          <span
                            key={skill}
                            className="text-[11px] font-medium bg-purple-50 text-purple-700 border border-purple-200/50 px-2 py-0.5 rounded-md"
                          >
                            {skill}
                          </span>
                        ))}
                        {post.skills.length > 3 && (
                          <span className="text-[10px] font-medium text-muted-foreground self-center px-1">
                            +{post.skills.length - 3} more
                          </span>
                        )}
                      </div>
                    )}

                    {/* Meta Row */}
                    <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-purple-100/80 mt-auto">
                      <span className="flex items-center gap-1.5 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                        <span className="capitalize">{post.location || post.workMode || "Flexible"}</span>
                      </span>
                      {post.deadline && (
                        <span className="flex items-center gap-1.5 font-medium text-purple-700/80 bg-purple-50 px-2 py-0.5 rounded-md">
                          <Calendar className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                          <span>{post.deadline}</span>
                        </span>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-2">
                      <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex-1 border border-purple-200/80 bg-card text-purple-900 hover:bg-purple-50 text-xs font-semibold py-2.5 rounded-xl transition flex items-center justify-center gap-1"
                      >
                        <span>Details</span>
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs font-semibold py-2.5 rounded-xl transition shadow-md shadow-purple-500/20 flex items-center justify-center gap-1"
                      >
                        <span>Interested</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-2 mt-12 mb-6"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="w-10 h-10 flex items-center justify-center rounded-xl border border-purple-200 bg-card text-purple-800 hover:bg-purple-50 disabled:opacity-40 disabled:hover:bg-card transition shadow-sm cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </motion.button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <motion.button
                key={page}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCurrentPage(page)}
                className={`w-10 h-10 rounded-xl text-xs font-bold transition shadow-sm cursor-pointer ${
                  currentPage === page
                    ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-purple-500/20"
                    : "border border-purple-200 bg-card text-purple-900 hover:bg-purple-50"
                }`}
              >
                {page}
              </motion.button>
            ))}

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="w-10 h-10 flex items-center justify-center rounded-xl border border-purple-200 bg-card text-purple-800 hover:bg-purple-50 disabled:opacity-40 disabled:hover:bg-card transition shadow-sm cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
}