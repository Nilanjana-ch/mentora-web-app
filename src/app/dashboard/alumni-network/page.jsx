"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { getUsersByRole } from "../../../lib/api/users";
import { sendRequest } from "../../../lib/api/requests";
import {
  Building2,
  GraduationCap,
  MessageSquare,
  Check,
  Loader2,
  Users,
  Briefcase,
} from "lucide-react";

const getInitials = (name = "") =>
  name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export default function AlumniNetworkPage() {
  const { data: session } = authClient.useSession();
  const [alumni, setAlumni] = useState([]);
  const [loading, setLoading] = useState(true);
  const [requestingId, setRequestingId] = useState(null);
  const [sentTo, setSentTo] = useState([]);

  useEffect(() => {
    getUsersByRole("alumni")
      .then((data) => setAlumni(data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSendMessage = async (person) => {
    if (!session?.user) {
      alert("Please log in to send a message.");
      return;
    }

    setRequestingId(person._id);
    try {
      await sendRequest({
        studentEmail: session.user.email,
        studentName: session.user.name,
        recipientEmail: person.email,
        recipientName: person.name,
        type: "message",
        message: `Hi ${person.name}, I'd love to connect with you.`,
      });
      setSentTo((prev) => [...prev, person._id]);
    } catch (err) {
      console.error(err);
      alert("Something went wrong while sending the message.");
    } finally {
      setRequestingId(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-2 text-purple-600">
        <Loader2 className="w-7 h-7 animate-spin" />
        <span className="text-sm font-medium text-slate-500">
          Loading Alumni Network...
        </span>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full relative bg-purple-50/20 overflow-hidden py-8 px-4 md:px-8">
      {/* Background Decorator Ambient Glows */}
      <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-purple-100/50 blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-24 w-72 h-72 rounded-full bg-purple-200/30 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Page Header */}
        <div className="mb-8 pb-4 border-b border-purple-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="p-3 rounded-xl bg-purple-100 text-purple-700 shadow-xs border border-purple-200/60">
              <GraduationCap className="w-6 h-6" strokeWidth={2} />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
                Alumni Network
                <span className="bg-purple-100 text-purple-800 text-xs font-bold px-2.5 py-0.5 rounded-full border border-purple-200">
                  {alumni.length} Available
                </span>
              </h1>
              <p className="text-xs md:text-sm text-slate-500 font-medium mt-0.5">
                Connect directly with experienced graduates for career guidance & insights.
              </p>
            </div>
          </div>
        </div>

        {/* Vertical Stack List */}
        {alumni.length === 0 ? (
          <div className="bg-white/80 backdrop-blur-xs border border-purple-100 rounded-2xl p-10 text-center shadow-xs">
            <Users className="w-10 h-10 text-purple-300 mx-auto mb-3" />
            <p className="text-base font-bold text-slate-700">No Alumni Found</p>
            <p className="text-xs md:text-sm text-slate-400 mt-1">
              Check back soon as new members join the platform.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {alumni.map((person) => {
              const isSent = sentTo.includes(person._id);
              const isRequesting = requestingId === person._id;

              return (
                <div
                  key={person._id}
                  className="bg-white/95 backdrop-blur-xs border border-purple-100 rounded-2xl p-5 shadow-xs hover:border-purple-200 hover:shadow-md transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-5 group"
                >
                  {/* Left Column: User Profile Info */}
                  <div className="flex items-start sm:items-center gap-4 min-w-0 flex-1">
                    {/* Avatar */}
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-100 to-purple-200 text-purple-700 flex items-center justify-center text-sm font-bold shrink-0 border border-purple-200 shadow-xs">
                      {getInitials(person.name)}
                    </div>

                    {/* Details */}
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-base font-bold text-slate-900 tracking-tight truncate">
                          {person.name}
                        </h2>
                        {person.designation && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-purple-700 bg-purple-50 border border-purple-100 px-2.5 py-0.5 rounded-md">
                            <Briefcase className="w-3.5 h-3.5" />
                            {person.designation}
                          </span>
                        )}
                      </div>

                      {/* Company Info */}
                      {person.company && (
                        <p className="flex items-center gap-1.5 text-xs md:text-sm font-medium text-slate-500">
                          <Building2 className="w-4 h-4 text-purple-400 shrink-0" />
                          <span className="truncate">{person.company}</span>
                        </p>
                      )}

                      {/* Expertise / Fields */}
                      {person.interestedFields?.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                            Focus:
                          </span>
                          {person.interestedFields.map((field) => (
                            <span
                              key={field}
                              className="text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-100 px-2.5 py-0.5 rounded-full"
                            >
                              {field}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Action Button */}
                  <div className="shrink-0 flex items-center justify-end pt-3 md:pt-0 border-t md:border-t-0 border-purple-100/60">
                    <button
                      onClick={() => handleSendMessage(person)}
                      disabled={isRequesting || isSent}
                      className={`w-full md:w-auto px-5 py-2.5 rounded-xl text-xs md:text-sm font-bold flex items-center justify-center gap-2 transition-all duration-200 shadow-xs ${
                        isSent
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default"
                          : "bg-purple-600 text-white hover:bg-purple-700 active:scale-[0.98] disabled:opacity-60 cursor-pointer"
                      }`}
                    >
                      {isSent ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span>Message Sent</span>
                        </>
                      ) : isRequesting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <MessageSquare className="w-4 h-4" />
                          <span>Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}