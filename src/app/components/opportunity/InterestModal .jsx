"use client";

import { useState } from "react";
import { sendRequest } from "@/lib/api/requests";
import { authClient } from "@/lib/auth-client";
import { toast } from "@heroui/react";

export default function InterestModal({ post, onClose, onSuccess }) {
  const { data: session } = authClient.useSession();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSend = async (e) => {
    e.preventDefault();
    if (!session) return alert("Please login first!");

    setLoading(true);
    const payload = {
      postId: post._id,
      postTitle: post.title,
      studentEmail: session.user.email,
      studentName: session.user.name,
      recipientEmail: post.authorEmail,
      recipientName: post.authorName,
      type: "post_interest",
      message,
    };

    try {
      const res = await sendRequest(payload);
      if (res.insertedId) {
        toast.success("Interest sent successfully!");
        onClose();
        onSuccess?.();
      } else {
        toast.error("Something went wrong.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl p-8 w-full max-w-lg shadow-2xl">
        <div className="text-center mb-6">
          <h2 className="text-xl font-bold text-foreground">Show Interest</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Sending interest for <span className="font-medium text-foreground">{post.title}</span>
          </p>
        </div>

        <form onSubmit={handleSend} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-muted-foreground mb-1 block">Your Name</label>
              <input
                value={session?.user?.name || ""}
                readOnly
                className="w-full border border-border rounded-lg px-4 h-11 text-sm text-muted-foreground bg-muted outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground mb-1 block">Email</label>
              <input
                value={session?.user?.email || ""}
                readOnly
                className="w-full border border-border rounded-lg px-4 h-11 text-sm text-muted-foreground bg-muted outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-muted-foreground mb-1 block">Posted by</label>
            <input
              value={`${post.authorName} (${post.authorRole})`}
              readOnly
              className="w-full border border-border rounded-lg px-4 h-11 text-sm text-muted-foreground bg-muted outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-muted-foreground mb-1 block">Message</label>
            <textarea
              placeholder="Tell them why you're a good fit for this opportunity..."
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full border border-border rounded-lg px-4 py-3 text-sm text-foreground outline-none resize-none focus:border-ring"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 border border-border text-sm text-muted-foreground rounded-lg hover:bg-muted transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 bg-black text-white text-sm font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Interest"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}