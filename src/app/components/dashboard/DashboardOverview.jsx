// "use client";

// import { authClient } from "@/lib/auth-client";
// import { 
//   Users, 
//   Bookmark, 
//   CalendarCheck, 
//   Network, 
//   Sparkles, 
//   UserPlus, 
//   Briefcase 
// } from "lucide-react";

// export default function StudentDashboard() {
//   const { data: session } = authClient.useSession();
//   const userName = session?.user?.name || "Student";

//   // Updated stats based on your reference image
//   const stats = [
//     { 
//       label: "My Mentor(s)", 
//       value: "1", 
//       icon: Users, 
//       detail: "Active Mentor Assigned", 
//       badge: "Connected" 
//     },
//     { 
//       label: "My Interests", 
//       value: "7", 
//       icon: Bookmark, 
//       detail: "Internships & Opportunities", 
//       badge: "Bookmarked" 
//     },
//     { 
//       label: "Booked Sessions", 
//       value: "2", 
//       icon: CalendarCheck, 
//       detail: "Upcoming Events & Updates", 
//       badge: "Scheduled" 
//     },
//     { 
//       label: "Network Contacts", 
//       value: "115", 
//       icon: Network, 
//       detail: "Alumni & Faculty Network", 
//       badge: "+12 New" 
//     },
//   ];

//   // Demo Connections Data
//   const connections = [
//     {
//       id: "1",
//       name: "Syed Iqbal Hossain",
//       role: "Data Scientist at TechCorp",
//       tag: "Recommended Alumni",
//       initials: "DC",
//     },
//     {
//       id: "2",
//       name: "Ruhul Amin",
//       role: "Software Engineer & Hiring Lead",
//       tag: "Hiring Opportunity",
//       initials: "SJ",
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
//                 Student Portal
//               </span>
//             </div>
            
//             <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight">
//               Welcome to Mentora  , <span className="font-serif italic font-normal text-purple-100">{userName}</span>
//             </h1>
            
//             <p className="text-purple-100/90 text-xs sm:text-sm font-light leading-snug">
              
//             </p>
//           </div>

//           <div className="shrink-0">
//             <button className="inline-flex items-center gap-1.5 bg-white text-purple-900 font-bold hover:bg-purple-50 shadow-sm hover:shadow transition-all rounded-full px-4 py-2 text-xs active:scale-95">
//               <UserPlus size={15} />
//               <span>Find Mentors</span>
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

//       {/* Connections & Mentorships Section */}
//       <div className="bg-white border border-purple-100/90 rounded-[1.75rem] p-5 md:p-6 shadow-[0_4px_20px_rgba(124,58,237,0.03)] space-y-5">
        
//         <div className="flex items-center justify-between pb-2 border-b border-purple-50">
//           <div>
//             <h2 className="text-lg font-bold text-slate-900 tracking-tight">My Connections & Mentorships</h2>
//             <p className="text-xs text-slate-400 mt-0.5">.</p>
//           </div>
//         </div>

//         {/* Recommended Alumni & Hiring Leads */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           {connections.map((item) => (
//             <div
//               key={item.id}
//               className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-purple-50/40 via-white to-white border border-purple-100 hover:border-purple-300 transition-all duration-200 shadow-sm group cursor-pointer"
//             >
//               <div className="flex items-center gap-3.5">
//                 <div className="w-11 h-11 rounded-xl bg-purple-600 text-white font-bold text-xs flex items-center justify-center shadow-md shadow-purple-500/20 shrink-0">
//                   {item.initials}
//                 </div>

//                 <div className="space-y-0.5">
//                   <span className="text-[10px] font-semibold text-purple-700 bg-purple-100 px-2 py-0.5 rounded-md">
//                     {item.tag}
//                   </span>
//                   <h3 className="text-xs font-bold text-slate-900 group-hover:text-purple-700 transition-colors">
//                     {item.name}
//                   </h3>
//                   <p className="text-[11px] text-slate-500">
//                     {item.role}
//                   </p>
//                 </div>
//               </div>

//               <button className="p-2 rounded-lg bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-all shadow-sm">
//                 <Briefcase size={15} />
//               </button>
//             </div>
//           ))}
//         </div>

//       </div>

//     </div>
//   );
// }