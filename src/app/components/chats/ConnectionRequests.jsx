"use client";

import { useEffect, useState } from "react";
import { getConnections, answerConnection } from "@/lib/api/chat";

// Connection request: je request pathiyeche tar list + accept/reject
export default function ConnectionRequests({ me, onChange }) {
  const [items, setItems] = useState([]);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  const load = () =>
    getConnections()
      .then((d) => setItems(Array.isArray(d) ? d : []))
      .catch((e) => console.error(e));

  useEffect(() => { load(); }, []);

  const incoming = items.filter(
    (c) => c.status === "pending" && c.toEmail.toLowerCase() === me
  );
  const sent = items.filter(
    (c) => c.status === "pending" && c.fromEmail.toLowerCase() === me
  );

  const answer = async (id, status) => {
    setBusy(id);
    setError("");
    try {
      await answerConnection(id, status);
      await load();
      if (status === "accepted") onChange?.(); // contact list-e notun jon ashbe
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setBusy("");
    }
  };

  if (incoming.length === 0 && sent.length === 0) return null;

  return (
    <div className="border-b border-purple-100 bg-purple-50/50 px-4 py-3 space-y-2">
      <p className="text-xs font-bold uppercase tracking-wide text-purple-700">
        Connection requests
      </p>

      {incoming.map((c) => (
        <div key={c._id} className="bg-white border border-purple-100 rounded-xl p-3">
          <p className="text-sm font-semibold text-gray-900 truncate">{c.fromName}</p>
          <p className="text-xs text-gray-500 truncate">{c.fromEmail}</p>
          <div className="flex gap-2 mt-2">
            <button
              disabled={busy === c._id}
              onClick={() => answer(c._id, "accepted")}
              className="flex-1 h-8 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold disabled:opacity-50"
            >
              Accept
            </button>
            <button
              disabled={busy === c._id}
              onClick={() => answer(c._id, "rejected")}
              className="flex-1 h-8 rounded-lg border border-purple-200 text-purple-700 hover:bg-purple-50 text-xs font-semibold disabled:opacity-50"
            >
              Reject
            </button>
          </div>
        </div>
      ))}

      {sent.map((c) => (
        <p key={c._id} className="text-xs text-gray-500">
          Waiting for <span className="font-semibold text-gray-700">{c.toName}</span> to accept
        </p>
      ))}

      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}