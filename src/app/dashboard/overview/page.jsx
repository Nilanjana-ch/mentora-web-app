"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { getRequestsByStudent, getRequestsByRecipient } from "@/lib/api/requests";
import { Heart, FileText, Users, CheckCircle, Clock, Briefcase } from "lucide-react";
import { getPostsByAuthor } from "../../../lib/api/post";

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-card border border-border rounded-xl p-5 flex items-center gap-4">
    <div className={`w-11 h-11 rounded-lg flex items-center justify-center ${color}`}>
      <Icon size={20} />
    </div>
    <div>
      <p className="text-2xl font-bold text-foreground">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  </div>
);

export default function OverviewPage() {
  const { data: session } = authClient.useSession();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);

  const role = session?.user?.role?.toLowerCase();

  useEffect(() => {
    if (!session?.user?.email || !role) return;

    const load = async () => {
      if (role === "student") {
        const requests = await getRequestsByStudent(session.user.email);
        setStats({
          total: requests.length,
          pending: requests.filter((r) => r.status === "pending").length,
          accepted: requests.filter((r) => r.status === "accepted").length,
        });
      } else if (role === "teacher" || role === "alumni") {
        const [posts, requests] = await Promise.all([
          getPostsByAuthor(session.user.email),
          getRequestsByRecipient(session.user.email),
        ]);
        setStats({
          totalPosts: posts.length,
          pendingInterests: requests.filter((r) => r.status === "pending").length,
          acceptedStudents: requests.filter((r) => r.status === "accepted").length,
        });
      }
      setLoading(false);
    };

    load().catch(console.error);
  }, [session, role]);

  if (loading || !stats) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground mb-1">
        Welcome back, {session?.user?.name?.split(" ")[0]} 👋
      </h1>
      <p className="text-sm text-muted-foreground mb-6 capitalize">{role} Dashboard</p>

      {role === "student" && (
        <div className="">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard icon={Heart} label="Total Requests Sent" value={stats.total} color="bg-blue-100 text-blue-700" />
          <StatCard icon={Clock} label="Pending" value={stats.pending} color="bg-amber-100 text-amber-700" />
          <StatCard icon={CheckCircle} label="Accepted" value={stats.accepted} color="bg-green-100 text-green-700" />
        </div>

        <div className="bg-card border border-border rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.02)] p-6 space-y-4 mt-10">
        <h3 className="text-base font-bold text-foreground">Recent Activity</h3>
        <ul className="space-y-3.5">
          <li className="text-sm text-muted-foreground flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground"></span>
            Added a new item to your <span className="font-medium text-foreground">&quot;Interested&quot;</span> list.
          </li>
          <li className="text-sm text-muted-foreground flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground"></span>
            Viewed detailed info on an item.
          </li>
          <li className="text-sm text-muted-foreground flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground"></span>
            Updated your student profile information.
          </li>
          <li className="text-sm text-muted-foreground flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground"></span>
            Explored platform updates and announcements.
          </li>
        </ul>
      </div>
    </div>
     
      )}

      {(role === "teacher" || role === "alumni") && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard icon={FileText} label="Opportunities Posted" value={stats.totalPosts} color="bg-blue-100 text-blue-700" />
          <StatCard icon={Clock} label="Pending Interests" value={stats.pendingInterests} color="bg-amber-100 text-amber-700" />
          <StatCard
            icon={role === "teacher" ? Users : Briefcase}
            label={role === "teacher" ? "Supervised Students" : "Accepted Students"}
            value={stats.acceptedStudents}
            color="bg-green-100 text-green-700"
          />
        </div>
      )}
    </div>
  );
}