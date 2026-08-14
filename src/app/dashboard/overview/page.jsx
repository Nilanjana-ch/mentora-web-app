"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { getRequestsByStudent, getRequestsByRecipient } from "@/lib/api/requests";
import { Heart, FileText, Users, CheckCircle, Clock, Briefcase, Sparkles, Zap, ArrowRight, BookOpen, Search, PlusCircle, LayoutDashboard } from "lucide-react";
import { getPostsByAuthor } from "../../../lib/api/post";
import Link from "next/link";

// Lucrative StatCard with lavender theme
const StatCard = ({ icon: Icon, label, value, color, description, href }) => (
  <div className="bg-white/95 backdrop-blur-sm border border-purple-100 rounded-3xl p-6 flex items-start gap-5 shadow-lg shadow-purple-950/5 transition hover:border-purple-200 hover:shadow-purple-950/10 hover:-translate-y-0.5 relative group overflow-hidden">
    
    {/* Decorative background circle */}
    <div className={`absolute -bottom-8 -right-8 w-28 h-28 rounded-full ${color} opacity-20 group-hover:scale-110 transition-transform duration-300`}/>

    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border shadow-inner relative z-10 ${color}`}>
      <Icon size={26} strokeWidth={1.5} />
    </div>
    <div className="space-y-1 relative z-10">
      <p className="text-4xl font-extrabold text-gray-950 tracking-tight">{value}</p>
      <p className="text-sm font-semibold text-gray-800 leading-snug">{label}</p>
      {description && <p className="text-xs text-gray-500 font-medium pt-0.5">{description}</p>}
    </div>
    
    {href && (
        <Link href={href} className="absolute inset-0 z-20" title={`View ${label}`}/>
    )}
  </div>
);

// Helper for dynamic quick actions based on role
const getQuickActions = (role) => {
  if (role === "student") {
    return [
      { label: "Explore Opportunities", icon: Search, href: "/all-opportunities", bg: "bg-purple-600", text: "text-white", accent: "text-purple-200" },
      { label: "Check Sent Requests", icon: Heart, href: "/dashboard/sent-requests", bg: "bg-white", text: "text-gray-900", accent: "text-purple-600" },
      { label: "Edit My Profile", icon: Users, href: "/dashboard/profile", bg: "bg-white", text: "text-gray-900", accent: "text-purple-600" },
    ];
  }
  return [
    { label: "Post New Opportunity", icon: PlusCircle, href: "/dashboard/my-posts", bg: "bg-purple-600", text: "text-white", accent: "text-purple-200" },
    { label: "Review Received Interests", icon: Heart, href: "/dashboard/received-interests", bg: "bg-white", text: "text-gray-900", accent: "text-purple-600" },
    { label: "View Supervised Students", icon: Users, href: "/dashboard/supervised-students", bg: "bg-white", text: "text-gray-900", accent: "text-purple-600" },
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
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-9 h-9 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const quickActions = getQuickActions(role);

  return (
    <div className="min-h-screen w-full relative bg-gray-50/50 overflow-hidden">
      
      {/* Designer background elements */}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-purple-100 opacity-50 blur-3xl pointer-events-none"/>
      <div className="absolute top-1/2 -right-40 w-80 h-80 rounded-full bg-purple-200 opacity-30 blur-3xl pointer-events-none"/>

      {/* Background Pattern Layer */}
      <div 
        className="absolute inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: "url('/background_pattern.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed'
        }}
      />

      {/* Main Content Layer */}
      <div className="relative z-10 max-w-7xl mx-auto py-12 px-6 md:px-8">
        
        {/* Page Header */}
        <div className="mb-12 flex items-center justify-between gap-6 flex-wrap pb-8 border-b border-purple-100/70">
          <div className="flex items-center gap-5">
             <div className="p-3.5 rounded-3xl bg-white border border-purple-100 shadow-lg shadow-purple-950/5 text-purple-600">
                <LayoutDashboard size={28} strokeWidth={1.5}/>
             </div>
             <div>
                <h1 className="text-4xl font-extrabold text-gray-950 tracking-tighter">
                  Welcome back, {session?.user?.name?.split(" ")[0]} 👋
                </h1>
                <p className="text-base text-purple-800 font-semibold mt-1.5 flex items-center gap-2">
                  <Sparkles size={18} className="text-purple-600" />
                  Your Mentora {role} dashboard is ready for action.
                </p>
             </div>
          </div>
          <div className="flex items-center gap-2.5 bg-purple-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-lg shadow-purple-500/20 transition hover:bg-purple-700">
            <Zap size={18} />
            <span>Platform Hub</span>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mb-14">
            <h2 className="text-2xl font-bold text-gray-950 tracking-tight mb-7 flex items-center gap-3">
                <FileText size={22} className="text-purple-500"/>
                Key Performance Indicators
            </h2>
            {role === "student" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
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
                color="bg-amber-50 text-amber-700 border-amber-100"
                description="Awaiting faculty review"
                href="/dashboard/sent-requests?status=pending"
                />
                <StatCard 
                icon={CheckCircle} 
                label="Applications Accepted" 
                value={stats.accepted} 
                color="bg-emerald-50 text-emerald-800 border-emerald-100"
                description="Collaborations ready to begin"
                href="/dashboard/sent-requests?status=accepted"
                />
            </div>
            )}

            {(role === "teacher" || role === "alumni") && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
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
                color="bg-amber-50 text-amber-700 border-amber-100"
                description="Applications requiring your review"
                href="/dashboard/received-interests?status=pending"
                />
                <StatCard
                icon={role === "teacher" ? Users : Briefcase}
                label={role === "teacher" ? "Supervised Students" : "Accepted Students"}
                value={stats.acceptedStudents}
                color="bg-emerald-50 text-emerald-800 border-emerald-100"
                description="Your active student network"
                href="/dashboard/supervised-students"
                />
            </div>
            )}
        </div>

        {/* Quick Actions - Designer Style */}
        <div className="bg-white/95 backdrop-blur-sm border border-purple-100 rounded-3xl p-10 shadow-lg shadow-purple-950/5 relative overflow-hidden">
            
            {/* Background design accents */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-purple-50 rounded-bl-full opacity-60"/>
            <div className="absolute bottom-[-20px] left-[-20px] w-24 h-24 bg-purple-100 rounded-full opacity-40 blur-lg"/>

            <div className="relative z-10">
                <div className="flex items-center justify-between gap-4 mb-9 flex-wrap">
                    <div>
                        <h3 className="text-2xl font-bold text-gray-950 tracking-tight">Quick Launchpad</h3>
                        <p className="text-base text-gray-600 font-medium mt-1">Jump directly to your most frequent tasks.</p>
                    </div>
                     <div className="flex items-center gap-2 bg-purple-100 border border-purple-200 text-purple-900 text-xs font-bold px-4 py-1.5 rounded-full shadow-inner">
                        <Zap size={14} className="text-purple-600" />
                        <span>Action Center</span>
                     </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {quickActions.map((action, index) => (
                    <Link key={index} href={action.href} className={`flex flex-col items-center text-center gap-5 p-8 rounded-3xl transition duration-300 transform hover:scale-[1.03] hover:shadow-xl shadow-md relative group ${action.bg} ${action.text} ${action.bg === 'bg-white' ? 'border border-purple-100 hover:border-purple-200' : 'hover:bg-purple-700'}`}>
                    
                    {action.bg === 'bg-purple-600' && (
                         <div className="absolute top-3 right-3 w-3 h-3 rounded-full bg-white opacity-40 animate-pulse"/>
                    )}

                    <div className={`p-4 rounded-2xl ${action.bg === 'bg-purple-600' ? 'bg-white/15' : 'bg-purple-100'}`}>
                        <action.icon size={26} className={action.bg === 'bg-purple-600' ? 'text-white' : 'text-purple-600'}/>
                    </div>
                    <span className="text-sm font-bold leading-tight flex-1 flex items-center">{action.label}</span>
                    
                    <div className={`mt-auto pt-4 border-t w-full flex justify-center ${action.bg === 'bg-purple-600' ? 'border-white/10' : 'border-purple-100'}`}>
                        <ArrowRight size={20} className={`transition-transform group-hover:translate-x-1 ${action.accent}`} />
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