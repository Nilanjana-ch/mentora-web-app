// "use client";

// import { useState } from "react";
// import { authClient } from "@/lib/auth-client";
// import { 
//   FileText, 
//   Rocket, 
//   Calendar, 
//   CheckCircle2, 
//   Sparkles, 
//   Plus, 
//   UserCheck, 
//   Check, 
//   X 
// } from "lucide-react";

// export default function TeacherDashboard() {
//   const { data: session } = authClient.useSession();
//   const userName = session?.user?.name || "Teacher";

//   // Demo student requests state
//   const [requests, setRequests] = useState([
//     {
//       id: "STU-102",
//       name: "Sophia Martinez",
//       major: "Computer Science (3rd Year)",
//       topic: "AI & Machine Learning Research",
//       date: "2 hours ago",
//       initials: "SM",
//     },
//     {
//       id: "STU-205",
//       name: "Liam O'Connor",
//       major: "Data Science (4th Year)",
//       topic: "Predictive Analytics & Big Data",
//       date: "5 hours ago",
//       initials: "LO",
//     },
//     {
//       id: "STU-319",
//       name: "Aisha Patel",
//       major: "Software Engineering (3rd Year)",
//       topic: "Cloud Architecture Mentorship",
//       date: "1 day ago",
//       initials: "AP",
//     },
//   ]);

//   // Handle Accept or Decline actions
//   const handleAction = (id) => {
//     setRequests((prev) => prev.filter((student) => student.id !== id));
//   };

//   // The 4 metrics
//   const stats = [
//     { 
//       label: "Manage Posts", 
//       value: "12", 
//       icon: FileText, 
//       detail: "3 Active Callouts", 
//       badge: "4 New Replies" 
//     },
//     { 
//       label: "Ongoing Projects", 
//       value: "3", 
//       icon: Rocket, 
//       detail: "5 Student Fellows", 
//       badge: "In Progress" 
//     },
//     { 
//       label: "Upcoming Events", 
//       value: "5", 
//       icon: Calendar, 
//       detail: "Next: Research Symposium", 
//       badge: "2 This Week" 
//     },
//     { 
//       label: "My Work", 
//       value: "18", 
//       icon: CheckCircle2, 
//       detail: "Completed Research & Papers", 
//       badge: "Published" 
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-[#faf8ff] p-4 sm:p-6 md:p-8 space-y-6 max-w-7xl mx-auto font-sans text-slate-800">
      
//       {/* Compact Classy Hero Header Banner */}
//       <div className="relative overflow-hidden bg-gradient-to-br from-[#7c3aed] via-[#8b5cf6] to-[#a78bfa] text-white p-5 sm:p-6 md:p-7 rounded-[1.75rem] shadow-lg shadow-purple-500/10 border border-white/10">
//         <div className="absolute top-0 right-0 -mt-10 -mr-10 w-60 h-60 bg-white/15 rounded-full blur-2xl pointer-events-none" />
//         <div className="absolute bottom-0 left-1/3 -mb-10 w-48 h-48 bg-purple-900/20 rounded-full blur-xl pointer-events-none" />

//         <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//           <div className="space-y-1.5 max-w-xl">
//             <div className="flex items-center gap-2">
//               <span className="inline-flex items-center gap-1 bg-white/15 backdrop-blur-md border border-white/20 text-purple-100 font-semibold text-[10px] sm:text-xs py-0.5 px-2.5 rounded-full shadow-sm">
//                 <Sparkles size={12} className="text-purple-200" />
//                 Faculty Portal
//               </span>
//             </div>
            
//             <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight">
//               Welcome back, <span className="font-serif italic font-normal text-purple-100">{userName}</span> 👨‍🏫
//             </h1>
            
//             <p className="text-purple-100/90 text-xs sm:text-sm font-light leading-snug">
//               Manage posts, track projects, organize events, and showcase your published work.
//             </p>
//           </div>

//           <div className="shrink-0">
//             <button className="inline-flex items-center gap-1.5 bg-white text-purple-900 font-bold hover:bg-purple-50 shadow-sm hover:shadow transition-all rounded-full px-4 py-2 text-xs active:scale-95">
//               <Plus size={15} />
//               <span>Create Post</span>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* 4 Metric Cards Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
//         {stats.map((stat) => {
//           const Icon = stat.icon;
//           return (
//             <div
//               key={stat.label}
//               className="group relative bg-white border border-purple-100/90 p-5 rounded-[1.5rem] shadow-[0_4px_20px_rgba(124,58,237,0.03)] hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300 ease-out h-40 cursor-pointer overflow-hidden flex flex-col justify-between hover:-translate-y-1"
//             >
//               <div className="absolute inset-0 bg-gradient-to-br from-purple-50/60 via-purple-50/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

//               <div className="flex justify-between items-start relative z-10">
//                 <span className="text-[10px] font-bold uppercase tracking-wider text-purple-600/80">
//                   {stat.label}
//                 </span>
//                 <div className="p-2 rounded-xl bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300 shadow-sm group-hover:scale-110">
//                   <Icon size={16} />
//                 </div>
//               </div>

//               <div className="relative z-10 space-y-1.5">
//                 <div className="flex items-baseline justify-between">
//                   <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight group-hover:text-purple-950 transition-colors">
//                     {stat.value}
//                   </span>
//                   <span className="inline-block bg-purple-50 text-purple-700 font-semibold text-[10px] px-2 py-0.5 rounded-full group-hover:bg-purple-100 transition-colors">
//                     {stat.badge}
//                   </span>
//                 </div>
//                 <p className="text-xs text-slate-400 group-hover:text-purple-700/80 transition-colors font-medium text-left">
//                   {stat.detail}
//                 </p>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Mentorship Requests Section */}
//       <div className="bg-white border border-purple-100/90 rounded-[1.75rem] p-5 md:p-6 shadow-[0_4px_20px_rgba(124,58,237,0.03)] space-y-5">
        
//         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-purple-50">
//           <div>
//             <div className="flex items-center gap-2">
//               <UserCheck size={18} className="text-purple-600" />
//               <h2 className="text-lg font-bold text-slate-900 tracking-tight">Mentorship Requests</h2>
//             </div>
//             <p className="text-xs text-slate-400 mt-0.5">Students seeking your guidance for research and project work.</p>
//           </div>

//           <span className="self-start sm:self-auto bg-purple-100 text-purple-700 font-bold text-[11px] px-2.5 py-0.5 rounded-full">
//             {requests.length} Pending
//           </span>
//         </div>

//         {/* Requests List */}
//         <div className="space-y-3">
//           {requests.length === 0 ? (
//             <div className="text-center py-8 space-y-1 bg-purple-50/30 rounded-xl border border-dashed border-purple-200">
//               <p className="text-xs font-semibold text-slate-600">All requests have been reviewed!</p>
//               <p className="text-[11px] text-slate-400">New mentorship requests from students will appear here.</p>
//             </div>
//           ) : (
//             requests.map((student) => (
//               <div
//                 key={student.id}
//                 className="flex flex-col md:flex-row items-start md:items-center justify-between p-3.5 md:p-4 rounded-xl bg-gradient-to-r from-purple-50/40 via-white to-white border border-purple-100 hover:border-purple-300 transition-all duration-200 gap-3 shadow-sm"
//               >
//                 {/* Student Info */}
//                 <div className="flex items-center gap-3">
//                   <div className="w-10 h-10 rounded-xl bg-purple-600 text-white font-bold text-xs flex items-center justify-center shadow-md shadow-purple-500/20 shrink-0">
//                     {student.initials}
//                   </div>

//                   <div className="space-y-0.5">
//                     <div className="flex items-center gap-2 flex-wrap">
//                       <h3 className="text-xs font-bold text-slate-900">{student.name}</h3>
//                       <span className="text-[9px] font-mono text-purple-700 bg-purple-100 px-1.5 py-0.5 rounded font-semibold">
//                         {student.id}
//                       </span>
//                       <span className="text-[11px] text-slate-400">• {student.date}</span>
//                     </div>

//                     <p className="text-[11px] text-slate-500">
//                       {student.major}
//                     </p>

//                     <p className="text-[11px] text-purple-800 font-semibold">
//                       Topic: <span className="font-normal text-slate-700">{student.topic}</span>
//                     </p>
//                   </div>
//                 </div>

//                 {/* Actions (Accept / Decline Buttons) */}
//                 <div className="flex items-center gap-2 w-full md:w-auto justify-end pt-2 md:pt-0 border-t md:border-t-0 border-purple-100">
//                   <button
//                     onClick={() => handleAction(student.id)}
//                     className="inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[11px] px-3 py-1.5 rounded-lg transition-all shadow-sm active:scale-95"
//                   >
//                     <Check size={13} />
//                     <span>Accept</span>
//                   </button>

//                   <button
//                     onClick={() => handleAction(student.id)}
//                     className="inline-flex items-center gap-1 bg-rose-50 hover:bg-rose-100 text-rose-600 font-semibold text-[11px] px-3 py-1.5 rounded-lg transition-all active:scale-95"
//                   >
//                     <X size={13} />
//                     <span>Decline</span>
//                   </button>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>

//       </div>

//     </div>
//   );
// }