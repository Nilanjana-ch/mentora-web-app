"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { getRequestsByStudent, getRequestsByRecipient } from "@/lib/api/requests";
import {
  Heart,
  FileText,
  Users,
  CheckCircle,
  Clock,
  Briefcase,
  Zap,
  ArrowRight,
  Search,
  PlusCircle,
  LayoutDashboard,
  Loader2,
} from "lucide-react";
import { getPostsByAuthor } from "../../../lib/api/post";
import Link from "next/link";

// StatCard with comfortable typography & high-contrast hierarchy
const StatCard = ({ icon: Icon, label, value, color, description, href }) => (
  <div className="bg-white/95 backdrop-blur-sm border border-purple-100/90 rounded-2xl p-5 flex items-start gap-4 shadow-sm hover:border-purple-200 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 relative group overflow-hidden">
    {/* Background Glow */}
    <div
      className={`absolute -bottom-8 -right-8 w-24 h-24 rounded-full ${color} opacity-20 group-hover:scale-125 transition-transform duration-300`}
    />

    <div
      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border shadow-xs relative z-10 ${color}`}
    >
      <Icon className="w-5 h-5" strokeWidth={2} />
    </div>

    <div className="space-y-1 relative z-10 min-w-0 flex-1">
      <p className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight leading-none">
        {value}
      </p>
      <p className="text-sm font-bold text-slate-700 truncate leading-snug">
        {label}
      </p>
      {description && (
        <p className="text-xs text-slate-500 font-medium truncate pt-0.5">
          {description}
        </p>
      )}
    </div>

    {href && (
      <Link href={href} className="absolute inset-0 z-20" title={`View ${label}`} />
    )}
  </div>
);

// Helper for dynamic quick actions based on role
const getQuickActions = (role) => {
  if (role === "student") {
    return [
      {
        label: "Explore Opportunities",
        icon: Search,
        href: "/all-opportunities",
        bg: "bg-purple-600",
        text: "text-white",
        accent: "text-purple-200",
      },
      {
        label: "Check Sent Requests",
        icon: Heart,
        href: "/dashboard/sent-requests",
        bg: "bg-white",
        text: "text-slate-800",
        accent: "text-purple-600",
      },
      {
        label: "Edit My Profile",
        icon: Users,
        href: "/dashboard/profile",
        bg: "bg-white",
        text: "text-slate-800",
        accent: "text-purple-600",
      },
    ];
  }
  return [
    {
      label: "Post New Opportunity",
      icon: PlusCircle,
      href: "/dashboard/my-posts",
      bg: "bg-purple-600",
      text: "text-white",
      accent: "text-purple-200",
    },
    {
      label: "Review Received Interests",
      icon: Heart,
      href: "/dashboard/received-interests",
      bg: "bg-white",
      text: "text-slate-800",
      accent: "text-purple-600",
    },
    {
      label: "View Supervised Students",
      icon: Users,
      href: "/dashboard/supervised-students",
      bg: "bg-white",
      text: "text-slate-800",
      accent: "text-purple-600",
    },
  ];
};

export default function OverviewPage() {
  const { data: session } = authClient.useSession();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);

  const role = session?.user?.role?.toLowerCase();

  useEffect(() => {
    if (!session?.user?.email || !role) return;

    const load = async () => {
      try {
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
      } catch (error) {
        console.error("Error loading overview stats:", error);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [session, role]);

  if (loading || !stats) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-2 text-purple-600">
        <Loader2 className="w-7 h-7 animate-spin" />
        <span className="text-sm font-medium text-slate-500">Loading dashboard...</span>
      </div>
    );
  }

  const quickActions = getQuickActions(role);

  return (
    <div className="min-h-screen w-full relative bg-purple-50/20 overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-purple-100/60 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -right-24 w-72 h-72 rounded-full bg-purple-200/40 blur-3xl pointer-events-none" />

      {/* Main Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto py-8 px-4 md:px-8">
        {/* Page Header */}
        <div className="mb-8 flex items-center justify-between gap-4 pb-4 border-b border-purple-200/70">
          <div className="flex items-center gap-3.5">
            <div className="p-3 rounded-xl bg-white border border-purple-200/80 shadow-xs text-purple-600">
              <LayoutDashboard className="w-6 h-6" strokeWidth={2} />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
                Welcome back, {session?.user?.name?.split(" ")[0]}
              </h1>
              <p className="text-xs md:text-sm text-slate-500 font-medium mt-0.5">
                Here is an overview of your activity and quick actions.
              </p>
            </div>
          </div>
        </div>

        {/* Key Performance Indicators Stats Section */}
        <div className="mb-8">
          <h2 className="text-sm md:text-base font-bold text-slate-800 tracking-tight mb-4 flex items-center gap-2">
            <FileText className="w-4 h-4 text-purple-600" />
            Key Performance Indicators
          </h2>

          {role === "student" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <StatCard
                icon={Heart}
                label="Total Requests Sent"
                value={stats.total}
                color="bg-purple-100 text-purple-700 border-purple-200"
                description="Your submitted applications"
                href="/dashboard/sent-requests"
              />
              <StatCard
                icon={Clock}
                label="Pending Decision"
                value={stats.pending}
                color="bg-amber-50 text-amber-700 border-amber-200/80"
                description="Awaiting faculty review"
                href="/dashboard/sent-requests?status=pending"
              />
              <StatCard
                icon={CheckCircle}
                label="Applications Accepted"
                value={stats.accepted}
                color="bg-emerald-50 text-emerald-800 border-emerald-200/80"
                description="Collaborations ready to begin"
                href="/dashboard/sent-requests?status=accepted"
              />
            </div>
          )}

          {(role === "teacher" || role === "alumni") && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <StatCard
                icon={FileText}
                label="Opportunities Posted"
                value={stats.totalPosts}
                color="bg-purple-100 text-purple-700 border-purple-200"
                description="Your listed research/project roles"
                href="/dashboard/my-posts"
              />
              <StatCard
                icon={Clock}
                label="Pending Interests"
                value={stats.pendingInterests}
                color="bg-amber-50 text-amber-700 border-amber-200/80"
                description="Applications requiring your review"
                href="/dashboard/received-interests?status=pending"
              />
              <StatCard
                icon={role === "teacher" ? Users : Briefcase}
                label={role === "teacher" ? "Supervised Students" : "Accepted Students"}
                value={stats.acceptedStudents}
                color="bg-emerald-50 text-emerald-800 border-emerald-200/80"
                description="Your active student network"
                href="/dashboard/supervised-students"
              />
            </div>
          )}
        </div>

        {/* Action Center / Quick Launchpad */}
        <div className="bg-white/95 backdrop-blur-sm border border-purple-200/70 rounded-3xl p-6 md:p-7 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-100/40 rounded-bl-full pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-4 mb-5">
              <div>
                <h3 className="text-sm md:text-base font-bold text-slate-900 tracking-tight">
                  Quick Launchpad
                </h3>
                <p className="text-xs md:text-sm text-slate-500 font-medium mt-0.5">
                  Jump directly to your most frequent tasks.
                </p>
              </div>
              <div className="flex items-center gap-1.5 bg-purple-100/70 border border-purple-200 text-purple-800 text-xs font-semibold px-3 py-1.5 rounded-full">
                <Zap className="w-3.5 h-3.5 text-purple-600" />
                <span>Action Center</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {quickActions.map((action, index) => (
                <Link
                  key={index}
                  href={action.href}
                  className={`flex flex-col items-center text-center gap-3 p-5 rounded-2xl transition-all duration-200 transform hover:scale-[1.01] hover:shadow-md relative group ${action.bg} ${action.text} ${
                    action.bg === "bg-white"
                      ? "border border-purple-100 hover:border-purple-300"
                      : "hover:bg-purple-700"
                  }`}
                >
                  <div
                    className={`p-3 rounded-xl ${
                      action.bg === "bg-purple-600" ? "bg-white/20" : "bg-purple-100/60"
                    }`}
                  >
                    <action.icon
                      className={`w-5 h-5 ${
                        action.bg === "bg-purple-600" ? "text-white" : "text-purple-600"
                      }`}
                    />
                  </div>

                  <span className="text-sm md:text-base font-bold leading-tight flex-1 flex items-center">
                    {action.label}
                  </span>

                  <div
                    className={`mt-auto pt-3 border-t w-full flex justify-center ${
                      action.bg === "bg-purple-600" ? "border-white/20" : "border-purple-100"
                    }`}
                  >
                    <ArrowRight
                      className={`w-4 h-4 transition-transform group-hover:translate-x-1.5 ${action.accent}`}
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}