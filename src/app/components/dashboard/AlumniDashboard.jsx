"use client";

import { authClient } from "@/lib/auth-client";
import { GraduationCap, Users, Briefcase, Calendar } from "lucide-react";

export default function AlumniDashboard() {
  const { data: session } = authClient.useSession();
  const userName = session?.user?.name || "Alumni";

  const stats = [
    { label: "Batch Year", value: "2018", icon: GraduationCap, color: "text-blue-600" },
    { label: "Network Connections", value: "340", icon: Users, color: "text-emerald-600" },
    { label: "Job Referrals", value: "4", icon: Briefcase, color: "text-indigo-600" },
    { label: "Upcoming Events", value: "2", icon: Calendar, color: "text-amber-600" },
  ];

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="bg-[#111111] text-white p-8 rounded-2xl shadow-sm space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Alumni Network 🎓, {userName}</h1>
        <p className="text-sm text-zinc-400 font-light">Stay connected with your batchmates and institution updates.</p>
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
