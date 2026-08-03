"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { MapPin, Laptop, GraduationCap, Calendar, Briefcase } from "lucide-react";
// import InterestBox from "../../components/opportunity/InterestBox";
import { getPostById } from "../../../lib/api/post";
import InterestBox from "@/app/components/opportunity/InterestBox ";

const categoryLabels = {
  "research-lab": "Research Lab",
  internship: "Internship",
  "full-time": "Full-time Role",
  project: "Project Collaboration",
};

const getInitials = (name = "") =>
  name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();

export default function OpportunityDetailsPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPostById(id)
      .then(setPost)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-muted-foreground text-sm">Loading...</div>;
  if (!post) return <div className="min-h-screen flex items-center justify-center text-muted-foreground text-sm">Opportunity not found.</div>;

  return (
    <div className="min-h-screen bg-background py-10 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Top: Image + Interest Box */}
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Left */}
          <div className="flex-1">
            {/* Image */}
            <div className="rounded-xl overflow-hidden h-72 w-full bg-blue-50 flex items-center justify-center">
              {post.coverImage ? (
                <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
              ) : (
                <Briefcase size={48} className="text-blue-300" />
              )}
            </div>

            {/* Category + Title + Organization */}
            <div className="mt-5">
              <span className="text-xs font-medium text-blue-700 bg-blue-100 px-2 py-1 rounded-md">
                {categoryLabels[post.category] || post.category}
              </span>
              <h1 className="text-2xl font-bold text-foreground mt-2">{post.title}</h1>
              <div className="flex items-center gap-1 text-blue-500 text-sm mt-1">
                <MapPin size={14} />
                <span>{post.organization}</span>
              </div>
              <p className="text-muted-foreground text-sm mt-3 leading-relaxed">{post.description}</p>
            </div>

            {/* Author */}
            <div className="mt-5 flex items-center gap-3 border border-border rounded-lg p-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-semibold shrink-0">
                {getInitials(post.authorName)}
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{post.authorName}</p>
                <p className="text-xs text-muted-foreground capitalize">{post.authorRole}</p>
              </div>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-3 mt-6">
              <div className="border border-border rounded-lg p-3 flex items-center gap-2 text-sm text-muted-foreground">
                <Laptop size={16} className="text-blue-500" />
                <span className="capitalize">{post.workMode}</span>
              </div>
              <div className="border border-border rounded-lg p-3 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin size={16} className="text-blue-500" />
                {post.location || "Not specified"}
              </div>
              {post.minCGPA && (
                <div className="border border-border rounded-lg p-3 flex items-center gap-2 text-sm text-muted-foreground">
                  <GraduationCap size={16} className="text-blue-500" />
                  Min. CGPA {post.minCGPA}
                </div>
              )}
              {post.deadline && (
                <div className="border border-border rounded-lg p-3 flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar size={16} className="text-blue-500" />
                  Deadline: {post.deadline}
                </div>
              )}
            </div>

            {/* Required Skills */}
            {post.skills?.length > 0 && (
              <div className="mt-5 border border-border rounded-lg p-4">
                <h3 className="text-sm font-semibold text-blue-600 mb-3">🔵 Required Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {post.skills.map((skill) => (
                    <span key={skill} className="text-xs bg-surface-2 text-muted-foreground px-3 py-1 rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Eligible Departments */}
            {post.eligibleDepartments?.length > 0 && (
              <div className="mt-4 border border-border rounded-lg p-4">
                <h3 className="text-sm font-semibold text-orange-500 mb-2">🟠 Eligible Departments</h3>
                <p className="text-sm text-blue-500">{post.eligibleDepartments.join(", ")}</p>
              </div>
            )}

            {post.externalLink && (
              <a
                href={post.externalLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm text-blue-600 hover:underline"
              >
                Visit external link →
              </a>
            )}
          </div>

          {/* Right — Interest Box */}
          <div className="w-full lg:w-72 flex-shrink-0">
            <InterestBox post={post} />
          </div>
        </div>

      </div>
    </div>
  );
}