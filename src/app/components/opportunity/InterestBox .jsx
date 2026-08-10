"use client";

import { useState } from "react";
import { BadgeCheck } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import InterestModal from "./InterestModal ";
// import InterestModal from "./InterestModal";

const categoryLabels = {
  "research-lab": "Research Lab",
  internship: "Internship",
  "full-time": "Full-time Role",
  project: "Project Collaboration",
};

export default function InterestBox({ post }) {
  const { data: session } = authClient.useSession();
  const [showModal, setShowModal] = useState(false);
  const [applied, setApplied] = useState(false);

  const isOwner = session?.user?.email === post.authorEmail;

  return (
    <>
      <div className="border border-border rounded-xl p-5 sticky top-8 space-y-3">
        <p className="text-sm text-muted-foreground">
          {categoryLabels[post.category] || post.category}
        </p>

        {isOwner ? (
          <div className="text-center text-sm text-muted-foreground bg-muted rounded-lg py-3 px-2">
            This is your own post
          </div>
        ) : (
          <button
            onClick={() => setShowModal(true)}
            disabled={applied}
            className={`w-full py-3 rounded-lg text-sm font-semibold transition
              ${applied ? "bg-green-600 text-white" : "bg-black text-white hover:bg-gray-800"}
              disabled:opacity-70`}
          >
            {applied ? "Interest sent" : "Show Interest"}
          </button>
        )}

        <button className="w-full border border-border text-foreground text-sm font-medium py-3 rounded-lg hover:bg-muted transition">
          Save for later
        </button>

        <div className="pt-3 border-t border-border space-y-2 text-sm text-foreground">
          <p className="flex items-center gap-2">
            <BadgeCheck size={16} className="text-green-600" /> Verified opportunity
          </p>
          <p className="flex items-center gap-2">
            <BadgeCheck size={16} className="text-green-600" /> Direct mentor contact
          </p>
          <p className="flex items-center gap-2">
            <BadgeCheck size={16} className="text-green-600" /> Response within days
          </p>
        </div>
      </div>

      {showModal && !isOwner && (
        <InterestModal
          post={post}
          onClose={() => setShowModal(false)}
          onSuccess={() => setApplied(true)}
        />
      )}
    </>
  );
}
