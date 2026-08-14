"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { getRequestsByRecipient } from "@/lib/api/requests";
import { Users, ExternalLink, GraduationCap, MessageSquare, BookOpen } from "lucide-react";

const getInitials = (name = "") =>
  name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();

export default function SupervisedStudentsPage() {
  const { data: session } = authClient.useSession();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session?.user?.email) return;
    getRequestsByRecipient(session.user.email)
      .then((data) => {
        const accepted = (data || []).filter((r) => r.status === "accepted");

        // group by postId
        const grouped = accepted.reduce((acc, req) => {
          const key = req.postId || "unknown";
          if (!acc[key]) {
            acc[key] = { postId: req.postId, postTitle: req.postTitle, students: [] };
          }
          acc[key].students.push(req);
          return acc;
        }, {});

        setProjects(Object.values(grouped));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [session]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-9 h-9 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full relative bg-gray-50/50">
      {/* Background Image Layer */}
      <div 
        className="absolute inset-0 z-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: "url('/background_pattern.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed'
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto py-8 px-4 md:px-0">
        
        {/* Page Header */}
        <div className="mb-8 flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-950 tracking-tight">Supervised Students</h1>
            <p className="text-sm text-purple-700 font-medium mt-1">
              Active student mentorships and collaborative research projects.
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2 bg-purple-50 border border-purple-100 text-purple-800 text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-sm">
            <GraduationCap size={16} className="text-purple-600" />
            <span>Mentorship Hub</span>
          </div>
        </div>

        {/* Empty State or Project List */}
        {projects.length === 0 ? (
          <div className="bg-white/95 backdrop-blur-sm border border-purple-100 rounded-3xl p-12 text-center shadow-lg shadow-purple-950/5">
            <div className="w-16 h-16 rounded-full bg-purple-50 border border-purple-100 text-purple-500 flex items-center justify-center mx-auto mb-4 shadow-inner">
              <Users size={28} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">No Supervised Students Yet</h3>
            <p className="text-sm font-medium text-gray-500 max-w-md mx-auto">
              When you accept student applications or research proposals, they will automatically appear here grouped by project.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {projects.map((project) => (
              <div 
                key={project.postId} 
                className="bg-white/95 backdrop-blur-sm border border-purple-100 rounded-3xl p-6 md:p-8 space-y-6 shadow-lg shadow-purple-950/5 transition duration-200 hover:border-purple-200"
              >
                {/* Project Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-purple-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center shadow-inner border border-purple-200">
                      <BookOpen size={20} />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-gray-900 leading-snug">
                        {project.postTitle || "Untitled Project"}
                      </h2>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs font-semibold bg-purple-50 text-purple-700 px-2.5 py-0.5 rounded-md border border-purple-100/80">
                          {project.students.length} {project.students.length === 1 ? "Student" : "Students"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {project.postId && (
                    <Link
                      href={`/all-opportunities/${project.postId}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-700 hover:text-purple-900 bg-purple-50/80 hover:bg-purple-100 px-3 py-1.5 rounded-xl transition border border-purple-100 shadow-sm"
                    >
                      <span>View post</span>
                      <ExternalLink size={13} />
                    </Link>
                  )}
                </div>

                {/* Students List */}
                <div className="grid grid-cols-1 gap-3.5">
                  {project.students.map((student) => (
                    <div
                      key={student._id}
                      className="flex items-center justify-between border border-purple-100/80 bg-purple-50/30 hover:bg-white rounded-2xl p-4 transition duration-200 hover:shadow-sm"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-11 h-11 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-sm font-bold shadow-inner border border-purple-200 shrink-0">
                          {getInitials(student.studentName)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900">{student.studentName || "Student Name"}</p>
                          <p className="text-xs text-gray-500 font-medium mt-0.5">{student.studentEmail}</p>
                        </div>
                      </div>

                      <button
                        disabled
                        className="inline-flex items-center gap-1.5 text-xs font-medium border border-purple-200/60 text-purple-400 bg-white px-3.5 py-2 rounded-xl opacity-70 cursor-not-allowed shadow-2xs"
                      >
                        <MessageSquare size={13} />
                        <span>Message (soon)</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}