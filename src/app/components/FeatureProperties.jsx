"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { IoIosArrowRoundForward } from "react-icons/io";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { getAllPosts } from "@/lib/api/post";

const categoryLabels = {
  "research-lab": "Research Lab",
  internship: "Internship",
  "full-time": "Full-time Role",
  project: "Project Collaboration",
};

export default function FeaturedOpportunities() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    getAllPosts()
      .then((data) => {
        if (isMounted) {
          // Exactly 8 items for a 2-row x 4-column layout
          setPosts((data || []).slice(0, 8));
        }
      })
      .catch((error) => {
        console.error("Error fetching opportunities:", error);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-purple-50/40 transition-colors">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-14 gap-6">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.28em] text-purple-600 font-semibold">
              Featured
            </p>
            <h2 className="font-heading text-4xl sm:text-[2.75rem] text-purple-950 tracking-tight leading-tight">
              Latest Opportunities
            </h2>
          </div>
          <Link
            href="/all-opportunities"
            className="inline-flex items-center gap-3 px-7 py-3.5 bg-purple-700 text-white text-xs font-semibold uppercase tracking-[0.2em] rounded-full hover:bg-purple-800 transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 group cursor-pointer"
          >
            <span>See more</span>
            <IoIosArrowRoundForward className="text-xl transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Loading Spinner / Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              className="w-8 h-8 border-2 border-purple-600 border-t-transparent rounded-full"
            />
          </div>
        ) : posts.length === 0 ? (
          <p className="text-center text-purple-600/70 text-sm py-20">
            No opportunities found.
          </p>
        ) : (
          /* 4 Cards per row layout */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">
            {posts.map((post) => (
              <motion.div
                key={post?._id || Math.random()}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
                className="bg-white border border-purple-100 rounded-xl overflow-hidden flex flex-col shadow-sm hover:shadow-lg hover:border-purple-300 transition-all duration-300"
              >
                {/* Image / Icon Box */}
                <div className="h-40 w-full overflow-hidden bg-purple-100/60 flex items-center justify-center shrink-0">
                  {post?.coverImage ? (
                    <motion.img
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                      src={post.coverImage}
                      alt={post?.title || "Opportunity"}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Briefcase size={32} className="text-purple-400" />
                  )}
                </div>

                {/* Body Content */}
                <div className="p-4 flex flex-col gap-2 flex-1 justify-between">
                  <div className="space-y-2">
                    <span className="inline-block text-[11px] font-medium text-purple-700 bg-purple-100/80 px-2.5 py-0.5 rounded-full">
                      {categoryLabels[post?.category] || post?.category || "General"}
                    </span>
                    <h3 className="text-sm font-semibold text-purple-950 line-clamp-2 leading-snug">
                      {post?.title}
                    </h3>
                    <div className="flex items-center gap-1.5 text-purple-700/70 text-xs">
                      <span>📍</span>
                      <span className="truncate">{post?.organization || "N/A"}</span>
                    </div>
                  </div>

                  {/* Footer & Button */}
                  <div className="pt-3 mt-auto space-y-3">
                    <p className="text-purple-600 font-semibold text-xs capitalize">
                      {post?.workMode || "Flexible"}
                    </p>
                    <Link
                      href={`/all-opportunities/${post?._id}`}
                      className="inline-block w-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold py-2.5 rounded-lg transition-colors text-center"
                    >
                      View Detail
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}