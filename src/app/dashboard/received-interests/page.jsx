"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { getRequestsByRecipient, updateRequestStatus } from "@/lib/api/requests";
import { toast } from "@heroui/react";
import { Inbox, Check, X, Clock, MessageSquareQuote, Sparkles, Loader2 } from "lucide-react";

const getInitials = (name = "") =>
  name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();

export default function ReceivedInterestsPage() {
  const { data: session } = authClient.useSession();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    if (!session?.user?.email) return;
    getRequestsByRecipient(session.user.email)
      .then((data) => setRequests(data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [session]);

  const handleAction = async (id, status) => {
    setUpdatingId(id);
    try {
      const res = await updateRequestStatus(id, status);
      if (res.modifiedCount > 0) {
        setRequests((prev) =>
          prev.map((r) => (r._id === id ? { ...r, status } : r))
        );
        toast.success(status === "accepted" ? "Request accepted!" : "Request rejected.");
      } else {
        toast.error("Something went wrong.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong.");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-9 h-9 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full relative bg-gray-50/50">
      {/* Background Pattern Layer */}
      <div 
        className="absolute inset-0 z-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: "url('/background_pattern.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed'
        }}
      />

      {/* Main Content Layer */}
      <div className="relative z-10 max-w-4xl mx-auto py-8 px-4 md:px-0">
        
        {/* Page Header */}
        <div className="mb-8 flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-950 tracking-tight">Received Interests</h1>
            <p className="text-sm text-purple-700 font-medium mt-1">
              Review and manage incoming mentorship and project applications from students.
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2 bg-purple-50 border border-purple-100 text-purple-800 text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-sm">
            <Sparkles size={15} className="text-purple-600" />
            <span>Applications Inbox</span>
          </div>
        </div>

        {/* Empty State vs Requests List */}
        {requests.length === 0 ? (
          <div className="bg-white/95 backdrop-blur-sm border border-purple-100 rounded-3xl p-12 text-center shadow-lg shadow-purple-950/5">
            <div className="w-16 h-16 rounded-full bg-purple-50 border border-purple-100 text-purple-500 flex items-center justify-center mx-auto mb-4 shadow-inner">
              <Inbox size={28} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">No Interest Requests Yet</h3>
            <p className="text-sm font-medium text-gray-500 max-w-md mx-auto">
              When students express interest in your posted opportunities or projects, their applications will show up here.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {requests.map((req) => (
              <div
                key={req._id}
                className="bg-white/95 backdrop-blur-sm border border-purple-100 rounded-3xl p-6 md:p-7 flex flex-col md:flex-row md:items-start md:justify-between gap-6 shadow-lg shadow-purple-950/5 transition duration-200 hover:border-purple-200"
              >
                {/* Left Side: Student & Request Info */}
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center text-sm font-bold shrink-0 border border-purple-200 shadow-inner">
                    {getInitials(req.studentName)}
                  </div>
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base font-bold text-gray-900">{req.studentName || "Student Name"}</h3>
                      <span className="text-xs font-medium text-gray-500">({req.studentEmail})</span>
                    </div>

                    <p className="text-xs text-gray-600 font-medium flex items-center gap-1.5 flex-wrap">
                      <span>Applied for:</span>
                      <span className="bg-purple-50 border border-purple-100 text-purple-800 font-semibold px-2.5 py-0.5 rounded-md">
                        {req.postTitle || "Untitled Opportunity"}
                      </span>
                    </p>

                    {req.message && (
                      <div className="mt-3 bg-purple-50/50 border border-purple-100/80 rounded-2xl p-3.5 text-sm text-gray-700 relative">
                        <div className="flex items-start gap-2">
                          <MessageSquareQuote size={16} className="text-purple-500 shrink-0 mt-0.5" />
                          <p className="text-xs leading-relaxed text-gray-700 italic">{req.message}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Side: Action Buttons / Status Badge */}
                <div className="flex items-center gap-2.5 shrink-0 self-end md:self-center border-t md:border-t-0 pt-4 md:pt-0 border-purple-50 w-full md:w-auto justify-end">
                  {req.status === "pending" ? (
                    <>
                      <button
                        onClick={() => handleAction(req._id, "rejected")}
                        disabled={updatingId === req._id}
                        className="px-4 py-2 border border-purple-200 bg-white text-gray-700 hover:text-rose-600 hover:bg-rose-50 hover:border-rose-200 text-xs font-semibold rounded-xl transition duration-150 disabled:opacity-50 flex items-center gap-1.5 shadow-xs"
                      >
                        <X size={14} />
                        <span>Reject</span>
                      </button>
                      <button
                        onClick={() => handleAction(req._id, "accepted")}
                        disabled={updatingId === req._id}
                        className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold rounded-xl transition duration-150 shadow-md shadow-purple-500/20 disabled:opacity-50 flex items-center gap-1.5"
                      >
                        {updatingId === req._id ? (
                          <>
                            <Loader2 size={14} className="animate-spin" />
                            <span>Updating...</span>
                          </>
                        ) : (
                          <>
                            <Check size={14} />
                            <span>Accept Interest</span>
                          </>
                        )}
                      </button>
                    </>
                  ) : req.status === "accepted" ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 capitalize shadow-2xs">
                      <Check size={14} />
                      Accepted
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 capitalize shadow-2xs">
                      <X size={14} />
                      Rejected
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}