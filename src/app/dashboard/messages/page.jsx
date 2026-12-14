"use client";

import { useEffect, useRef, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { getSocket } from "@/lib/socket";
import { getContacts, getMessages, sendMessage, markRead } from "@/lib/api/chat";
import ConnectionRequests from "../../components/chats/ConnectionRequests";

const timeOf = (d) =>
  new Date(d).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

function Avatar({ c, size = "w-11 h-11" }) {
  return c.image ? (
    <img
      src={c.image}
      alt=""
      referrerPolicy="no-referrer"
      className={`${size} rounded-full object-cover border border-purple-200`}
    />
  ) : (
    <div className={`${size} rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold`}>
      {c.name?.charAt(0)?.toUpperCase() || "U"}
    </div>
  );
}

export default function MessagesPage() {
  const { data: session } = authClient.useSession();
  const me = session?.user?.email?.toLowerCase();
  const role = session?.user?.role?.toLowerCase();

  const [contacts, setContacts] = useState([]);
  const [loadingContacts, setLoadingContacts] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [active, setActive] = useState(null);
  const [messages, setMessages] = useState([]);
  const [canSend, setCanSend] = useState(true);
  const [loadingChat, setLoadingChat] = useState(false);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  // socket handler-e latest value pete ref
  const activeRef = useRef(null);
  const contactsRef = useRef([]);
  const listRef = useRef(null);

  useEffect(() => { activeRef.current = active; }, [active]);
  useEffect(() => { contactsRef.current = contacts; }, [contacts]);
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight; // shudhu chat box nichu jabe, page na
  }, [messages]);

  const loadContacts = () =>
    getContacts()
      .then((d) => {
        setContacts(Array.isArray(d) ? d : []);
        setLoadError("");
      })
      .catch((e) => {
        console.error("contacts failed:", e);
        setLoadError(e.message || "Could not load contacts.");
      })
      .finally(() => setLoadingContacts(false));

  useEffect(() => { loadContacts(); }, []);

  // ---- live: notun message + read receipt ----
  useEffect(() => {
    if (!me) return;
    const s = getSocket();
    if (!s) return;

    const onMessage = (m) => {
      const incoming = m.to === me;
      const otherEmail = incoming ? m.from : m.to;
      const isActive = activeRef.current?.email.toLowerCase() === otherEmail;

      if (isActive) {
        setMessages((prev) =>
          prev.some((x) => String(x._id) === String(m._id)) ? prev : [...prev, m]
        );
        if (incoming) {
          setCanSend(true);
          markRead(activeRef.current.email).catch(() => {});
        }
      }

      // contact list notun hole abar load, noile update
      if (!contactsRef.current.some((c) => c.email.toLowerCase() === otherEmail)) {
        loadContacts();
        return;
      }
      setContacts((prev) =>
        prev
          .map((c) =>
            c.email.toLowerCase() === otherEmail
              ? {
                  ...c,
                  lastMessage: { text: m.text, from: m.from, createdAt: m.createdAt },
                  unread: incoming && !isActive ? c.unread + 1 : c.unread,
                  canSend: incoming ? true : c.canSend,
                }
              : c
          )
          .sort((a, b) => {
            const ta = a.lastMessage ? new Date(a.lastMessage.createdAt).getTime() : 0;
            const tb = b.lastMessage ? new Date(b.lastMessage.createdAt).getTime() : 0;
            return tb - ta;
          })
      );
    };

    // onno jon amar message pore feleche -> ✓✓
    const onRead = (d) => {
      if (activeRef.current?.email.toLowerCase() === d.by) {
        setMessages((prev) =>
          prev.map((x) => (x.from === me && !x.readAt ? { ...x, readAt: d.readAt } : x))
        );
      }
    };

    s.on("message", onMessage);
    s.on("messages_read", onRead);
    return () => {
      s.off("message", onMessage);
      s.off("messages_read", onRead);
    };
  }, [me]);

  const openChat = async (c) => {
    setActive(c);
    setMessages([]);
    setError("");
    setCanSend(c.canSend);
    setLoadingChat(true);
    try {
      const data = await getMessages(c.email);
      setMessages(data.messages);
      setCanSend(data.canSend);
      if (c.unread > 0) {
        await markRead(c.email);
        setContacts((prev) => prev.map((x) => (x.email === c.email ? { ...x, unread: 0 } : x)));
      }
    } catch (err) {
      setError(err.message || "Could not load messages.");
    } finally {
      setLoadingChat(false);
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    const t = text.trim();
    if (!t || !active || sending) return;
    setSending(true);
    setError("");
    try {
      const saved = await sendMessage(active.email, t);
      setText("");
      setMessages((prev) =>
        prev.some((x) => String(x._id) === String(saved._id)) ? prev : [...prev, saved]
      );
    } catch (err) {
      setError(err.message || "Could not send the message.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-6">
      <h1 className="text-2xl font-bold text-gray-950 mb-4">Messages</h1>

      <div className="flex h-[75vh] bg-white border border-purple-100 rounded-3xl shadow-lg shadow-purple-950/5 overflow-hidden">
        {/* ---- Contact list ---- */}
        <aside className={`${active ? "hidden md:flex" : "flex"} w-full md:w-80 flex-col border-r border-purple-100`}>
          <div className="px-5 py-4 border-b border-purple-100 font-semibold text-gray-800">
            Conversations
          </div>
          {(role === "teacher" || role === "alumni") && me && (
            <ConnectionRequests me={me} onChange={loadContacts} />
          )}
          <div className="flex-1 overflow-y-auto">
            {loadingContacts ? (
              <p className="p-5 text-sm text-gray-500">Loading...</p>
            ) : loadError ? (
              <p className="p-5 text-sm text-red-600">{loadError}</p>
            ) : contacts.length === 0 ? (
              <p className="p-5 text-sm text-gray-500">
                No contacts yet. You can chat once a request or connection is accepted.
              </p>
            ) : (
              contacts.map((c) => (
                <button
                  key={c.email}
                  onClick={() => openChat(c)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-purple-50 transition ${
                    active?.email === c.email ? "bg-purple-50" : ""
                  }`}
                >
                  <Avatar c={c} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-sm text-gray-900 truncate">{c.name}</p>
                      {c.lastMessage && (
                        <span className="text-[11px] text-gray-400 shrink-0">
                          {timeOf(c.lastMessage.createdAt)}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs text-gray-500 truncate">
                        {c.lastMessage
                          ? `${c.lastMessage.from === me ? "You: " : ""}${c.lastMessage.text}`
                          : <span className="capitalize">{String(c.role).toLowerCase()}</span>}
                      </p>
                      {c.unread > 0 && (
                        <span className="shrink-0 min-w-5 h-5 px-1.5 rounded-full bg-purple-600 text-white text-[11px] font-bold flex items-center justify-center">
                          {c.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </aside>

        {/* ---- Chat window ---- */}
        <section className={`${active ? "flex" : "hidden md:flex"} flex-1 flex-col min-w-0`}>
          {!active ? (
            <div className="flex-1 flex items-center justify-center text-sm text-gray-400">
              Select a conversation to start chatting
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 px-5 py-3 border-b border-purple-100">
                <button
                  onClick={() => setActive(null)}
                  className="md:hidden text-purple-700 text-xl pr-1"
                  aria-label="Back"
                >
                  ←
                </button>
                <Avatar c={active} size="w-10 h-10" />
                <div className="min-w-0">
                  <p className="font-semibold text-gray-900 truncate">{active.name}</p>
                  <p className="text-xs text-gray-500 capitalize">
                    {String(active.role).toLowerCase()}
                    {active.company ? ` · ${active.company}` : ""}
                  </p>
                </div>
              </div>

              <div ref={listRef} className="flex-1 overflow-y-auto px-5 py-4 space-y-2 bg-gray-50/60">
                {loadingChat ? (
                  <p className="text-sm text-gray-500">Loading...</p>
                ) : messages.length === 0 ? (
                  <p className="text-sm text-gray-400 text-center mt-10">
                    {canSend ? "No messages yet. Say hello!" : "No messages yet."}
                  </p>
                ) : (
                  messages.map((m) => {
                    const mine = m.from === me;
                    return (
                      <div key={m._id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                        <div
                          className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm shadow-sm ${
                            mine
                              ? "bg-purple-600 text-white rounded-br-sm"
                              : "bg-white text-gray-800 border border-purple-100 rounded-bl-sm"
                          }`}
                        >
                          <p className="whitespace-pre-wrap break-words">{m.text}</p>
                          <p className={`text-[10px] mt-1 text-right ${mine ? "text-purple-100" : "text-gray-400"}`}>
                            {timeOf(m.createdAt)}
                            {mine && (
                              <span className={`ml-1 ${m.readAt ? "text-sky-200" : ""}`}>
                                {m.readAt ? "✓✓" : "✓"}
                              </span>
                            )}
                          </p>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {error && <p className="px-5 py-2 text-sm text-red-600 bg-red-50">{error}</p>}

              {canSend ? (
                <form onSubmit={handleSend} className="flex gap-3 p-4 border-t border-purple-100">
                  <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    maxLength={2000}
                    placeholder="Type a message..."
                    className="flex-1 border border-purple-200 rounded-xl px-4 h-11 text-sm outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                  />
                  <button
                    type="submit"
                    disabled={sending || !text.trim()}
                    className="px-6 h-11 bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold rounded-xl transition disabled:opacity-50"
                  >
                    Send
                  </button>
                </form>
              ) : (
                <div className="p-4 border-t border-purple-100 text-sm text-gray-500 text-center bg-gray-50">
                  You can reply once your supervisor sends you a message.
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}