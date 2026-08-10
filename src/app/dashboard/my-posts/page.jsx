"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
// import { getPostsByAuthor, deletePost } from "@/lib/api/posts";
import { toast } from "@heroui/react";
import EditPostModal from "../../components/opportunity/EditPostModal";
import { deletePost, getPostsByAuthor } from "../../../lib/api/post";

const categoryLabels = {
  "research-lab": "Research Lab",
  internship: "Internship",
  "full-time": "Full-time Role",
  project: "Project Collaboration",
};

export default function MyPostsPage() {
  const { data: session } = authClient.useSession();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingPost, setEditingPost] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    if (!session?.user?.email) return;
    getPostsByAuthor(session.user.email)
      .then((data) => setPosts(data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [session]);

  const handleDelete = async (id) => {
    if (!confirm("Delete this opportunity? This cannot be undone.")) return;
    setDeletingId(id);
    try {
      await deletePost(id);
      setPosts((prev) => prev.filter((p) => p._id !== id));
      toast.success("Opportunity deleted.");
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong.");
    } finally {
      setDeletingId(null);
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
        <h1 className="text-2xl font-bold text-foreground mb-6">My Posts</h1>

        {posts.length === 0 ? (
          <p className="text-sm text-muted-foreground">You have not posted any opportunities yet.</p>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <div key={post._id} className="bg-card border border-border rounded-xl p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="min-w-0">
                  <span className="text-xs font-medium text-blue-700 bg-blue-100 px-2 py-1 rounded-md">
                    {categoryLabels[post.category] || post.category}
                  </span>
                  <p className="text-sm font-semibold text-foreground mt-1">{post.title}</p>
                  <p className="text-xs text-muted-foreground">{post.organization}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {post.interestCount || 0} interest{post.interestCount === 1 ? "" : "s"} received
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => setEditingPost(post)}
                    className="px-4 py-2 border border-border text-sm text-foreground rounded-lg hover:bg-muted transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(post._id)}
                    disabled={deletingId === post._id}
                    className="px-4 py-2 border border-border text-sm text-red-600 rounded-lg hover:bg-red-50 transition disabled:opacity-50"
                  >
                    {deletingId === post._id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {editingPost && (
        <EditPostModal
          post={editingPost}
          onClose={() => setEditingPost(null)}
          onUpdated={(updated) =>
            setPosts((prev) => prev.map((p) => (p._id === updated._id ? updated : p)))
          }
        />
      )}
    </div>
  );
}