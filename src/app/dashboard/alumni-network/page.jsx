"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { Building2 } from "lucide-react";
import { getUsersByRole } from "../../../lib/api/users";
import { sendRequest } from "../../../lib/api/requests";
import { getConnections, sendConnection } from "@/lib/api/chat";

const getInitials = (name = "") =>
  name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();

const TABS = [
  { key: "alumni", label: "Alumni" },
  { key: "teacher", label: "Teachers" },
];

export default function AlumniNetworkPage() {
  const { data: session } = authClient.useSession();
  const role = session?.user?.role?.toLowerCase();
  const me = session?.user?.email?.toLowerCase();
  const isStudent = role === "student";
  const canConnect = role === "teacher" || role === "alumni";

  const [tab, setTab] = useState("alumni");
  const activeTab = isStudent ? "alumni" : tab; // student shudhu alumni dekhbe

  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(true);
  const [requestingId, setRequestingId] = useState(null);
  const [sentTo, setSentTo] = useState([]); // student: mentorship request pathano
  const [connMap, setConnMap] = useState({}); // teacher/alumni: email -> { status, direction }

  useEffect(() => {
    setLoading(true);
    getUsersByRole(activeTab)
      .then((data) => setPeople(data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [activeTab]);

  // teacher/alumni hole nijer connection gulo anbo
  useEffect(() => {
    if (!canConnect || !me) return;
    getConnections()
      .then((list) => {
        const map = {};
        (list || []).forEach((c) => {
          if (c.status === "rejected") return;
          const mine = c.fromEmail.toLowerCase() === me;
          const other = (mine ? c.toEmail : c.fromEmail).toLowerCase();
          map[other] = { status: c.status, direction: mine ? "sent" : "received" };
        });
        setConnMap(map);
      })
      .catch(console.error);
  }, [canConnect, me]);

  // student -> alumni mentorship request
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
      alert(err.message || "Something went wrong.");
    } finally {
      setRequestingId(null);
    }
  };

  // teacher/alumni -> teacher/alumni connection request
  const handleConnect = async (person) => {
    setRequestingId(person._id);
    try {
      await sendConnection(person.email);
      setConnMap((prev) => ({
        ...prev,
        [person.email.toLowerCase()]: { status: "pending", direction: "sent" },
      }));
      alert("Connection request sent!");
    } catch (err) {
      console.error(err);
      alert(err.message || "Something went wrong.");
    } finally {
      setRequestingId(null);
    }
  };

  const renderAction = (person) => {
    const btn = "mt-auto text-sm font-medium py-2 rounded-lg transition text-center";

    if (isStudent) {
      const sent = sentTo.includes(person._id);
      return (
        <button
          onClick={() => handleMentorshipRequest(person)}
          disabled={requestingId === person._id || sent}
          className={`${btn} ${sent ? "bg-green-100 text-green-700" : "bg-black text-white hover:bg-gray-800"} disabled:opacity-70`}
        >
          {sent ? "Request sent" : requestingId === person._id ? "Sending..." : "Request Mentorship"}
        </button>
      );
    }

    if (canConnect) {
      const conn = connMap[person.email?.toLowerCase()];
      if (conn?.status === "accepted") {
        return (
          <Link href="/dashboard/messages" className={`${btn} bg-green-100 text-green-700 hover:bg-green-200`}>
            Connected · Message
          </Link>
        );
      }
      if (conn?.status === "pending" && conn.direction === "received") {
        return (
          <Link href="/dashboard/messages" className={`${btn} bg-purple-100 text-purple-700 hover:bg-purple-200`}>
            Respond in Messages
          </Link>
        );
      }
      if (conn?.status === "pending") {
        return (
          <button disabled className={`${btn} bg-gray-100 text-gray-500`}>
            Request pending
          </button>
        );
      }
      return (
        <button
          onClick={() => handleConnect(person)}
          disabled={requestingId === person._id}
          className={`${btn} bg-black text-white hover:bg-gray-800 disabled:opacity-70`}
        >
          {requestingId === person._id ? "Sending..." : "Connect"}
        </button>
      );
    }

    return null;
  };

  // nijer card nijei dekhabe na
  const list = people.filter((p) => p.email?.toLowerCase() !== me);
  const tabLabel = TABS.find((t) => t.key === activeTab)?.label.toLowerCase();

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground mb-1">
        {canConnect ? "Network" : "Alumni Network"}
      </h1>
      <p className="text-sm text-muted-foreground mb-5">
        {canConnect
          ? "Connect with other teachers and alumni. Once accepted, you can message each other."
          : "Connect directly with alumni for career guidance and mentorship."}
      </p>

      {canConnect && (
        <div className="flex gap-2 mb-5">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium border transition ${
                activeTab === t.key
                  ? "bg-black text-white border-black"
                  : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <div className="min-h-[40vh] flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : list.length === 0 ? (
        <p className="text-sm text-muted-foreground">No {tabLabel} have joined yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {list.map((person) => {
            const place = activeTab === "teacher" ? person.department : person.company;
            return (
              <div key={person._id} className="bg-card border border-border rounded-xl p-5 flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-semibold shrink-0">
                    {getInitials(person.name)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">{person.name}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {person.designation || (activeTab === "teacher" ? "Teacher" : "Alumni")}
                    </p>
                  </div>
                </div>

                {place && (
                  <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Building2 size={13} /> {place}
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

                {renderAction(person)}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}