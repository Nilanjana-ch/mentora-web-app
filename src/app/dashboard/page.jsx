"use client";

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import TeacherDashboard from "../components/dashboard/TeacherDashboard";
import AlumniDashboard from "../components/dashboard/AlumniDashboard";
import DashboardOverview from "../components/dashboard/DashboardOverview";


export default function DashboardPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return (
      <div className="h-64 flex items-center justify-center text-muted-foreground font-medium">
        Loading Overview...
      </div>
    );
  }


  if (!session) {
    router.push("/auth/login");
    return null;
  }

  
  const role = session?.user?.role?.toLowerCase() || "student";

  
  if (role === "teacher") return <TeacherDashboard />;
  if (role === "alumni") return <AlumniDashboard />;
  
  
  return <DashboardOverview />;
}