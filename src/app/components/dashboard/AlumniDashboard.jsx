// "use client";

// import { authClient } from "@/lib/auth-client";
// import { GraduationCap, Users, Briefcase, Calendar, ArrowUpRight, Sparkles } from "lucide-react";

// export default function AlumniDashboard() {
//   const { data: session } = authClient.useSession();
//   const userName = session?.user?.name || "Alumni";

//   const stats = [
//     { label: "Batch Year", value: "2018", icon: GraduationCap, detail: "Computer Science" },
//     { label: "Network Connections", value: "340", icon: Users, detail: "+12 this month" },
//     { label: "Job Referrals", value: "4", icon: Briefcase, detail: "2 active requests" },
//     { label: "Upcoming Events", value: "2", icon: Calendar, detail: "Next: Annual Meetup" },
//   ];

//   return (
//     <div className="min-h-screen bg-[#faf8ff] p-4 md:p-8 space-y-8 max-w-7xl mx-auto font-sans text-slate-800">
      
//       {/* Hero Banner Header */}
//       <div className="relative overflow-hidden bg-gradient-to-r from-[#7c3aed] via-[#8b5cf6] to-[#a78bfa] text-white p-8 md:p-10 rounded-3xl shadow-lg shadow-purple-500/10">
//         <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
//         <div className="relative z-10 space-y-3 max-w-2xl">
//           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-medium tracking-wide border border-white/20">
//             <Sparkles size={14} className="text-purple-200" />
//             <span>Welcome back</span>
//           </div>
//           <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
//             Alumni Network, {userName} 👋
//           </h1>
//           <p className="text-purple-100 text-sm md:text-base font-light leading-relaxed">
//             Stay connected with your batchmates, discover career opportunities, and engage with institutional updates.
//           </p>
//         </div>
//       </div>

//       {/* Stats Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//         {stats.map((stat) => {
//           const Icon = stat.icon;
//           return (
//             <div
//               key={stat.label}
//               className="group relative bg-white border border-purple-100/80 hover:border-purple-300 p-6 rounded-2xl shadow-sm hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300 ease-out flex flex-col justify-between h-40 hover:-translate-y-1.5 cursor-pointer overflow-hidden"
//             >
//               {/* Subtle background color shift on hover */}
//               <div className="absolute inset-0 bg-gradient-to-br from-purple-50/0 to-purple-100/0 group-hover:from-purple-50/50 group-hover:to-purple-100/30 transition-all duration-500 pointer-events-none" />

//               <div className="flex justify-between items-start relative z-10">
//                 <span className="text-xs font-semibold uppercase tracking-wider text-purple-600/80">
//                   {stat.label}
//                 </span>
//                 <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300 shadow-sm group-hover:scale-110">
//                   <Icon size={20} />
//                 </div>
//               </div>

//               <div className="relative z-10 space-y-1">
//                 <span className="text-3xl font-extrabold text-slate-900 tracking-tight group-hover:text-purple-900 transition-colors">
//                   {stat.value}
//                 </span>
//                 <p className="text-xs text-slate-400 group-hover:text-purple-600/70 transition-colors font-medium">
//                   {stat.detail}
//                 </p>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Main Content Sections */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
//         {/* Recent Connections / Activity Card */}
//         <div className="lg:col-span-2 bg-white border border-purple-100/80 p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 space-y-6">
//           <div className="flex justify-between items-center border-b border-purple-50 pb-4">
//             <div>
//               <h2 className="text-lg font-bold text-slate-900">Recent Network Activity</h2>
//               <p className="text-xs text-slate-400">Updates from your batchmates and connections</p>
//             </div>
//             <button className="text-xs font-semibold text-purple-600 hover:text-purple-700 flex items-center gap-1 transition-colors">
//               View All <ArrowUpRight size={14} />
//             </button>
//           </div>

//           <div className="space-y-4">
//             {[
//               { name: "Sarah Jenkins", action: "shared a job referral at Google", time: "2h ago", avatar: "SJ" },
//               { name: "David Chen", action: "updated their current role to Tech Lead", time: "5h ago", avatar: "DC" },
//               { name: "Elena Rostova", action: "joined the Bay Area Alumni Chapter", time: "1d ago", avatar: "ER" },
//             ].map((activity, idx) => (
//               <div
//                 key={idx}
//                 className="flex items-center justify-between p-3.5 rounded-xl hover:bg-purple-50/60 transition-all duration-200 cursor-pointer border border-transparent hover:border-purple-100"
//               >
//                 <div className="flex items-center gap-3">
//                   <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-700 font-semibold text-xs flex items-center justify-center">
//                     {activity.avatar}
//                   </div>
//                   <div>
//                     <p className="text-sm font-medium text-slate-800">
//                       <span className="font-semibold text-slate-900">{activity.name}</span> {activity.action}
//                     </p>
//                     <span className="text-xs text-slate-400">{activity.time}</span>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Quick Actions / Events Card */}
//         <div className="bg-white border border-purple-100/80 p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 space-y-6">
//           <div className="border-b border-purple-50 pb-4">
//             <h2 className="text-lg font-bold text-slate-900">Upcoming Events</h2>
//             <p className="text-xs text-slate-400">Don't miss alumni gatherings</p>
//           </div>

//           <div className="space-y-4">
//             <div className="p-4 rounded-xl bg-purple-50/50 border border-purple-100/60 hover:border-purple-300 transition-all duration-200 cursor-pointer group">
//               <div className="flex items-center justify-between text-xs font-semibold text-purple-600 mb-1">
//                 <span>OCT 24, 2026</span>
//                 <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">Virtual</span>
//               </div>
//               <h3 className="text-sm font-bold text-slate-800 group-hover:text-purple-700 transition-colors">
//                 Global Alumni Tech Summit
//               </h3>
//               <p className="text-xs text-slate-500 mt-1">Keynote on AI trends and career growth.</p>
//             </div>

//             <div className="p-4 rounded-xl bg-purple-50/50 border border-purple-100/60 hover:border-purple-300 transition-all duration-200 cursor-pointer group">
//               <div className="flex items-center justify-between text-xs font-semibold text-purple-600 mb-1">
//                 <span>NOV 12, 2026</span>
//                 <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">In-Person</span>
//               </div>
//               <h3 className="text-sm font-bold text-slate-800 group-hover:text-purple-700 transition-colors">
//                 Annual Campus Homecoming
//               </h3>
//               <p className="text-xs text-slate-500 mt-1">Reconnect with professors and batchmates.</p>
//             </div>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }