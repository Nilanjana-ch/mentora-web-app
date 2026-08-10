"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { getRequestsByRecipient, updateRequestStatus } from "@/lib/api/requests";
import { toast } from "@heroui/react";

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
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-foreground mb-6">Received Interests</h1>

        {requests.length === 0 ? (
          <p className="text-sm text-muted-foreground">No interest requests yet.</p>
        ) : (
          <div className="space-y-4">
            {requests.map((req) => (
              <div
                key={req._id}
                className="bg-card border border-border rounded-xl p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
              >
                <div className="flex items-start gap-3 flex-1">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-semibold shrink-0">
                    {getInitials(req.studentName)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground">{req.studentName}</p>
                    <p className="text-xs text-muted-foreground mb-1">{req.studentEmail}</p>
                    <p className="text-xs text-muted-foreground">
                      Interested in: <span className="text-foreground font-medium">{req.postTitle}</span>
                    </p>
                    {req.message && (
                      <p className="text-sm text-foreground mt-2 bg-muted rounded-lg p-2">{req.message}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {req.status === "pending" ? (
                    <>
                      <button
                        onClick={() => handleAction(req._id, "rejected")}
                        disabled={updatingId === req._id}
                        className="px-4 py-2 border border-border text-sm text-foreground rounded-lg hover:bg-muted transition disabled:opacity-50"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => handleAction(req._id, "accepted")}
                        disabled={updatingId === req._id}
                        className="px-4 py-2 bg-black text-white text-sm font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
                      >
                        {updatingId === req._id ? "Updating..." : "Accept"}
                      </button>
                    </>
                  ) : (
                    <span
                      className={`text-xs font-medium px-3 py-1.5 rounded-md capitalize
                        ${req.status === "accepted" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
                    >
                      {req.status}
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