"use client";

import { authClient } from "@/lib/auth-client";
import { Heart, BookOpen, Eye, UserCheck } from "lucide-react";

export default function DashboardOverview() {
  const { data: session } = authClient.useSession();
  const userName = session?.user?.name || "Student";

 
  const stats = [
    { label: "Interested Items", value: "4", icon: Heart, color: "text-rose-600" },
    { label: "Viewed Items", value: "24", icon: Eye, color: "text-blue-600" },
    { label: "Enrolled Courses/Classes", value: "3", icon: BookOpen, color: "text-emerald-600" },
    { label: "Profile Status", value: "Completed", icon: UserCheck, color: "text-indigo-600" },
  ];

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Welcome Banner */}
      <div className="bg-[#111111] text-white p-8 rounded-2xl shadow-sm space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome Back 👋, {userName}
        </h1>
        <p className="text-sm text-zinc-400 font-light">
          View your interested items, track activity, and explore from your student dashboard.
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-card border border-border p-6 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex flex-col justify-between h-36">
              <div className="flex justify-between items-start">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{stat.label}</span>
                <Icon size={20} className={stat.color} />
              </div>
              <span className="text-3xl font-bold text-foreground tracking-tight">{stat.value}</span>
            </div>
          );
        })}
      </div>

      {/* Recent Activity Card */}
      <div className="bg-card border border-border rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.02)] p-6 space-y-4">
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
  );
}
