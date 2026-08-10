"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { getRequestsByRecipient } from "@/lib/api/requests";
import { Users, ExternalLink } from "lucide-react";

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
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-foreground mb-1">Supervised Students</h1>
        <p className="text-sm text-muted-foreground mb-6">
          Students currently working with you, grouped by project.
        </p>

        {projects.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No accepted students yet. Accepted interests will show up here automatically.
          </p>
        ) : (
          <div className="space-y-5">
            {projects.map((project) => (
              <div key={project.postId} className="bg-card border border-border rounded-xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Users size={16} className="text-blue-600" />
                    <h2 className="text-base font-semibold text-foreground">{project.postTitle}</h2>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-md">
                      {project.students.length} student{project.students.length > 1 ? "s" : ""}
                    </span>
                  </div>
                  {project.postId && (
                    <Link
                      href={`/all-opportunities/${project.postId}`}
                      className="text-xs text-blue-600 hover:underline flex items-center gap-1"
                    >
                      View post <ExternalLink size={12} />
                    </Link>
                  )}
                </div>

                <div className="space-y-3">
                  {project.students.map((student) => (
                    <div
                      key={student._id}
                      className="flex items-center justify-between border border-border rounded-lg p-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-semibold">
                          {getInitials(student.studentName)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{student.studentName}</p>
                          <p className="text-xs text-muted-foreground">{student.studentEmail}</p>
                        </div>
                      </div>

                      {/* pore chat feature add hole eikhane "Message" button bosbe */}
                      <button
                        disabled
                        className="text-xs border border-border text-muted-foreground px-3 py-1.5 rounded-md opacity-50 cursor-not-allowed"
                      >
                        Message (coming soon)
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