"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "@heroui/react";
import EditPostModal from "../../components/opportunity/EditPostModal";
import { deletePost, getPostsByAuthor } from "../../../lib/api/post";
import { FileText, Edit3, Trash2, Building2, Users, Sparkles, Loader2 } from "lucide-react";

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
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-9 h-9 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full relative bg-gray-50/50">
      {/* Background Pattern Layer */}
      <div 
        className="absolute inset-0 z-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: "url('/background_pattern.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed'
        }}
      />

      {/* Main Content Layer */}
      <div className="relative z-10 max-w-4xl mx-auto py-8 px-4 md:px-0">
        
        {/* Page Header */}
        <div className="mb-8 flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-950 tracking-tight">My Posts</h1>
            <p className="text-sm text-purple-700 font-medium mt-1">
              Manage and update your published opportunities and research collaborations.
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2 bg-purple-50 border border-purple-100 text-purple-800 text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-sm">
            <Sparkles size={15} className="text-purple-600" />
            <span>Post Management</span>
          </div>
        </div>

        {/* Empty State vs Posts List */}
        {posts.length === 0 ? (
          <div className="bg-white/95 backdrop-blur-sm border border-purple-100 rounded-3xl p-12 text-center shadow-lg shadow-purple-950/5">
            <div className="w-16 h-16 rounded-full bg-purple-50 border border-purple-100 text-purple-500 flex items-center justify-center mx-auto mb-4 shadow-inner">
              <FileText size={28} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">No Posts Yet</h3>
            <p className="text-sm font-medium text-gray-500 max-w-md mx-auto">
              You haven't posted any opportunities yet. When you create project openings or research lab roles, they will be listed here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <div
                key={post._id}
                className="bg-white/95 backdrop-blur-sm border border-purple-100 rounded-3xl p-6 md:p-7 flex flex-col md:flex-row md:items-center md:justify-between gap-5 shadow-lg shadow-purple-950/5 transition duration-200 hover:border-purple-200"
              >
                {/* Left Side Info */}
                <div className="min-w-0 space-y-2 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-purple-700 bg-purple-50 border border-purple-100 px-3 py-1 rounded-lg">
                      {categoryLabels[post.category] || post.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 leading-snug truncate">
                    {post.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-gray-500 pt-0.5">
                    {post.organization && (
                      <div className="flex items-center gap-1.5">
                        <Building2 size={14} className="text-purple-500" />
                        <span>{post.organization}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1.5 text-purple-700 bg-purple-50/50 px-2.5 py-0.5 rounded-md border border-purple-100/60">
                      <Users size={14} className="text-purple-600" />
                      <span>
                        {post.interestCount || 0} interest{post.interestCount === 1 ? "" : "s"} received
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Side Actions */}
                <div className="flex items-center gap-2.5 shrink-0 self-end md:self-center border-t md:border-t-0 pt-4 md:pt-0 border-purple-50 w-full md:w-auto justify-end">
                  <button
                    onClick={() => setEditingPost(post)}
                    className="px-4 py-2 border border-purple-200 bg-white hover:bg-purple-50/60 text-purple-700 text-xs font-semibold rounded-xl transition duration-150 flex items-center gap-1.5 shadow-xs"
                  >
                    <Edit3 size={14} />
                    <span>Edit</span>
                  </button>

                  <button
                    onClick={() => handleDelete(post._id)}
                    disabled={deletingId === post._id}
                    className="px-4 py-2 border border-purple-200 bg-white text-rose-600 hover:bg-rose-50 hover:border-rose-200 text-xs font-semibold rounded-xl transition duration-150 disabled:opacity-50 flex items-center gap-1.5 shadow-xs"
                  >
                    {deletingId === post._id ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        <span>Deleting...</span>
                      </>
                    ) : (
                      <>
                        <Trash2 size={14} />
                        <span>Delete</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Edit Modal Component */}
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