"use client";

import { useEffect, useState } from "react";
// import { getUsersByRole } from "@/lib/api/users";
// import { sendRequest } from "@/lib/api/requests";
import { authClient } from "@/lib/auth-client";
import { Briefcase, Building2 } from "lucide-react";
import { getUsersByRole } from "../../../lib/api/users";
import { sendRequest } from "../../../lib/api/requests";

const getInitials = (name = "") =>
  name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();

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

  const handleMentorshipRequest = async (person) => {
    setRequestingId(person._id);
    try {
      await sendRequest({
        studentEmail: session.user.email,
        studentName: session.user.name,
        recipientEmail: person.email,
        recipientName: person.name,
        type: "mentorship",
        message: `Hi ${person.name}, I'd love to connect with you for mentorship guidance.`,
      });
      setSentTo((prev) => [...prev, person._id]);
      alert("Mentorship request sent!");
    } catch (err) {
      console.error(err);
      alert("Something went wrong.");
    } finally {
      setRequestingId(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground mb-1">Alumni Network</h1>
      <p className="text-sm text-muted-foreground mb-6">
        Connect directly with alumni for career guidance and mentorship.
      </p>

      {alumni.length === 0 ? (
        <p className="text-sm text-muted-foreground">No alumni have joined yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {alumni.map((person) => (
            <div key={person._id} className="bg-card border border-border rounded-xl p-5 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-semibold shrink-0">
                  {getInitials(person.name)}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">{person.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{person.designation || "Alumni"}</p>
                </div>
              </div>

              {person.company && (
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Building2 size={13} /> {person.company}
                </p>
              )}

              {person.interestedFields?.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {person.interestedFields.slice(0, 3).map((field) => (
                    <span key={field} className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded">
                      {field}
                    </span>
                  ))}
                </div>
              )}

              <button
                onClick={() => handleMentorshipRequest(person)}
                disabled={requestingId === person._id || sentTo.includes(person._id)}
                className={`mt-auto text-sm font-medium py-2 rounded-lg transition
                  ${sentTo.includes(person._id) ? "bg-green-100 text-green-700" : "bg-black text-white hover:bg-gray-800"}
                  disabled:opacity-70`}
              >
                {sentTo.includes(person._id)
                  ? "Request sent"
                  : requestingId === person._id
                  ? "Sending..."
                  : "Request Mentorship"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}