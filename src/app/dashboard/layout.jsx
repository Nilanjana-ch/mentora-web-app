"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { 
  LayoutDashboard, 
  CalendarDays, 
  Heart, 
  User, 
  Home, 
  LogOut, 
  PlusCircleIcon, 
  Menu, 
  X, 
  BookOpen, 
  GraduationCap,
  Sparkles
} from "lucide-react";
import { HashLoader } from "react-spinners";

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (isPending) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-[#faf8ff] text-purple-900 font-medium">
        <HashLoader size={80} color="#7c3aed" />
        <p className="mt-4 text-xs font-semibold text-purple-800 tracking-wider uppercase">Loading Portal...</p>
      </div>
    );
  }

  const role = session?.user?.role?.toLowerCase() || "student";

  const menuItems = {
    student: [
      { label: "Overview", href: "/dashboard/overview", icon: LayoutDashboard },
      { label: "Interested Items", href: "/dashboard/my-requests", icon: Heart },
      { label: "Profile", href: "/dashboard/profile", icon: User },
    ],
    alumni: [
      { label: "Overview", href: "/dashboard/overview", icon: LayoutDashboard },
      { label: "Alumni Network", href: "/dashboard/alumni-network", icon: GraduationCap },
      { label: "Add Post", href: "/dashboard/add-post", icon: PlusCircleIcon },
      { label: "My Posts", href: "/dashboard/my-posts", icon: Home },
      { label: "Profile", href: "/dashboard/profile", icon: User },
    ],
    teacher: [
      { label: "Teacher Overview", href: "/dashboard/overview", icon: LayoutDashboard },
      { label: "Supervised Students", href: "/dashboard/supervised-students", icon: GraduationCap },
      { label: "Interest Received", href: "/dashboard/received-interests", icon: BookOpen },
      { label: "Add Post", href: "/dashboard/add-post", icon: PlusCircleIcon },
      { label: "My Posts", href: "/dashboard/my-posts", icon: Home },
      { label: "Profile", href: "/dashboard/profile", icon: User },
    ],
    admin: [
      { label: "Admin Overview", href: "/dashboard/overview", icon: LayoutDashboard },
      { label: "Manage Users", href: "/dashboard/admin/users", icon: User },
      { label: "All Bookings", href: "/dashboard/admin/all-bookings", icon: CalendarDays },
    ],
  };

  const currentLinks = menuItems[role] || menuItems.student;

  return (
    <div className="flex h-screen bg-[#faf8ff] overflow-hidden font-sans text-slate-800">
      
      {/* Mobile Backdrop Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-purple-950/40 backdrop-blur-sm z-20 lg:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Classy Dark Violet Sidebar */}
      <aside
        className={`fixed lg:static top-0 left-0 h-full w-64 bg-[#0f0a1e] text-purple-200/70 flex-shrink-0 z-30 transition-transform duration-300 ease-in-out border-r border-purple-900/30 shadow-2xl
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        <div className="flex flex-col justify-between h-full p-5">
          <div>
            {/* Header / Home Link */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-purple-900/40">
              <Link
                href="/"
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-2 text-xs text-purple-200/80 hover:text-white transition-colors font-medium bg-purple-900/30 px-3 py-2 rounded-xl border border-purple-500/20 shadow-inner"
              >
                <Home size={14} className="text-purple-400" />
                <span>Back To Home</span>
              </Link>

              <button
                className="text-purple-300 hover:text-white lg:hidden"
                onClick={() => setSidebarOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            {/* Role Indicator Badge */}
            <div className="px-3 mb-4">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-purple-300/80">
                <Sparkles size={11} className="text-purple-400" />
                {role} Navigation
              </span>
            </div>

            {/* Navigation Links */}
            <nav className="space-y-1.5">
              {currentLinks.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                      isActive
                        ? "bg-gradient-to-r from-[#7c3aed] to-[#8b5cf6] text-white shadow-md shadow-purple-600/30"
                        : "hover:bg-purple-900/30 hover:text-purple-100"
                    }`}
                  >
                    <Icon size={17} className={isActive ? "text-white" : "text-purple-400/80"} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* User Profile & Sign Out Footer */}
          <div className="border-t border-purple-900/40 pt-4 flex flex-col gap-3">
            <div className="flex items-center gap-3 px-2 py-1.5 rounded-xl bg-purple-900/20 border border-purple-500/10">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center text-white text-xs font-bold shadow-md shrink-0">
                {session?.user?.name?.charAt(0) || "U"}
              </div>
              <div className="truncate">
                <p className="text-xs text-purple-100 font-semibold truncate">
                  {session?.user?.name || "User"}
                </p>
                <p className="text-[10px] text-purple-300/60 capitalize font-medium">
                  {role} Account
                </p>
              </div>
            </div>

            <button
              onClick={() => authClient.signOut({ fetchOptions: { onSuccess: () => router.push("/") } })}
              className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-300/80 hover:bg-rose-950/30 hover:text-rose-200 transition-all text-left w-full border border-transparent hover:border-rose-900/40"
            >
              <LogOut size={16} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Topbar */}
        <div className="lg:hidden flex items-center justify-between bg-[#0f0a1e] px-4 py-3 flex-shrink-0 border-b border-purple-900/30">
          <button onClick={() => setSidebarOpen(true)} className="text-purple-200 hover:text-white p-1">
            <Menu size={22} />
          </button>
          
          <span className="text-purple-100 text-xs font-bold tracking-tight">Portal Dashboard</span>
          
          <div className="w-7 h-7 rounded-lg bg-purple-600 flex items-center justify-center text-white text-xs font-bold">
            {session?.user?.name?.charAt(0) || "U"}
          </div>
        </div>

        {/* Dynamic Page Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}