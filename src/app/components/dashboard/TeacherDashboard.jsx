"use client";

import { authClient } from "@/lib/auth-client";
import { BookOpen, Users, Calendar, Award } from "lucide-react";

export default function TeacherDashboard() {
  const { data: session } = authClient.useSession();
  const userName = session?.user?.name || "Teacher";

  const stats = [
    { label: "My Classes", value: "6", icon: BookOpen, color: "text-blue-600" },
    { label: "Total Students", value: "180", icon: Users, color: "text-emerald-600" },
    { label: "Schedules", value: "12", icon: Calendar, color: "text-indigo-600" },
    { label: "Department", value: "Science", icon: Award, color: "text-amber-600" },
  ];

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="bg-[#111111] text-white p-8 rounded-2xl shadow-sm space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Teacher Portal 👨‍🏫, {userName}</h1>
        <p className="text-sm text-zinc-400 font-light">Manage your classes, students, and academic notices.</p>
      </div>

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
    </div>
  );
}