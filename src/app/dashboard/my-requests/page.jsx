"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { getRequestsByStudent, cancelRequest } from "@/lib/api/requests";
import { toast } from "@heroui/react";

const statusStyles = {
  pending: "bg-amber-100 text-amber-700",
  accepted: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
};

export default function MyRequestsPage() {
  const { data: session } = authClient.useSession();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [removingId, setRemovingId] = useState(null);

  useEffect(() => {
    if (!session?.user?.email) return;
    getRequestsByStudent(session.user.email)
      .then((data) => setRequests(data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [session]);

  const handleRemove = async (id) => {
    setRemovingId(id);
    try {
      await cancelRequest(id);
      setRequests((prev) => prev.filter((r) => r._id !== id));
      toast.success("Removed.");
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong.");
    } finally {
      setRemovingId(null);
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
        <h1 className="text-2xl font-bold text-foreground mb-6">My Requests</h1>

        {requests.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            You haven not shown interest in any opportunity yet.
          </p>
        ) : (
          <div className="space-y-4">
            {requests.map((req) => (
              <div
                key={req._id}
                className="bg-card border border-border rounded-xl p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">{req.postTitle}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Sent to {req.recipientName}
                  </p>
                  {req.message && (
                    <p className="text-sm text-foreground mt-2 bg-muted rounded-lg p-2">
                      {req.message}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`text-xs font-medium px-3 py-1.5 rounded-md capitalize ${statusStyles[req.status]}`}
                  >
                    {req.status}
                  </span>
                  {req.postId && (
                    <Link
                      href={`/all-opportunities/${req.postId}`}
                      className="text-xs border border-border px-3 py-1.5 rounded-md hover:bg-muted transition"
                    >
                      View
                    </Link>
                  )}
                  <button
                    onClick={() => handleRemove(req._id)}
                    disabled={removingId === req._id}
                    className="text-xs border border-border px-3 py-1.5 rounded-md text-red-600 hover:bg-red-50 transition disabled:opacity-50"
                  >
                    {removingId === req._id ? "Removing..." : "Remove"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}