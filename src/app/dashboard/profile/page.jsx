"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { getUserByEmail, updateUser } from "@/lib/api/users";

export default function ProfilePage() {
  const { data: session } = authClient.useSession();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");

  const role = session?.user?.role?.toLowerCase();

  useEffect(() => {
    if (!session?.user?.email) return;
    getUserByEmail(session.user.email)
      .then((data) => {
        setUserData(data);
        setSkills(data?.skills || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [session]);

  const addSkill = (e) => {
    if (e.key === "Enter" && skillInput.trim()) {
      e.preventDefault();
      if (!skills.includes(skillInput.trim())) {
        setSkills((prev) => [...prev, skillInput.trim()]);
      }
      setSkillInput("");
    }
  };

  const removeSkill = (skill) => setSkills((prev) => prev.filter((s) => s !== skill));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    setSaving(true);
    try {
      const payload = {
        name: data.name,
        ...(role === "student" && {
          studentId: data.studentId,
          batch: data.batch,
          department: data.department,
          cgpa: data.cgpa ? parseFloat(data.cgpa) : undefined,
          resumeLink: data.resumeLink,
          skills,
        }),
        ...((role === "teacher" || role === "alumni") && {
          company: data.company,
          designation: data.designation,
          interestedFields: data.interestedFields
            ?.split(",")
            .map((f) => f.trim())
            .filter(Boolean),
        }),
      };

      const result = await updateUser(session.user.email, payload);
      if (result.modifiedCount > 0 || result.matchedCount > 0 || result.upsertedCount > 0) {
        alert("Profile updated successfully!");
      } else {
        alert("No changes were made.");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const inputClass = `w-full border border-purple-200 bg-white rounded-xl px-4 h-11 text-sm text-gray-800 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition shadow-sm`;
  const labelClass = `text-sm font-semibold text-gray-700 mb-1.5 block`;

  return (
    // FULL-PAGE CONTAINER WITH BACKGROUND
    <div className="min-h-screen w-full relative bg-gray-50/50">
      
      {/* 
        BACKGROUND IMAGE LAYER 
        This is placed absolutely behind everything and given 30% opacity (opacity-30)
      */}
      <div 
        className="absolute inset-0 z-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: "url('/background_pattern.png')", // Ensure image is in /public folder
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed' // Keeps pattern steady while scrolling form
        }}
      />

      {/* CONTENT LAYER */}
      <div className="relative z-10 max-w-2xl mx-auto py-8 px-4 md:px-0">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-950 tracking-tight">My Profile</h1>
          <p className="text-sm text-purple-700 font-medium capitalize mt-1 px-3 py-1 bg-purple-100 rounded-full inline-block">
            {role} Account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white/95 backdrop-blur-sm border border-purple-100 rounded-3xl p-6 md:p-10 space-y-8 shadow-lg shadow-purple-950/5">
          {/* Avatar + Email (read-only) */}
          <div className="flex items-center gap-5 pb-6 border-b border-purple-100">
            <div className="w-20 h-20 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-3xl font-bold shadow-inner border border-purple-200">
              {userData?.name?.charAt(0) || session?.user?.name?.charAt(0) || "U"}
            </div>
            <div>
              <p className="text-lg font-semibold text-gray-900">{session?.user?.email}</p>
              <p className="text-sm text-gray-500 mt-0.5">Primary identification (cannot be changed)</p>
            </div>
          </div>

          {/* Name */}
          <div>
            <label className={labelClass}>Full Name</label>
            <input name="name" defaultValue={userData?.name || session?.user?.name} className={inputClass} required placeholder="John Doe" />
          </div>

          {/* Student fields */}
          {role === "student" && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Student ID</label>
                  <input name="studentId" defaultValue={userData?.studentId} className={inputClass} placeholder="e.g. 2021331045" />
                </div>
                <div>
                  <label className={labelClass}>Batch</label>
                  <input name="batch" defaultValue={userData?.batch} className={inputClass} placeholder="e.g. 45" />
                </div>
              </div>

              <div>
                <label className={labelClass}>Department</label>
                <input name="department" defaultValue={userData?.department} className={inputClass} placeholder="e.g. Computer Science & Engineering" />
              </div>

              <div>
                <label className={labelClass}>Skills & Expertise</label>
                <div className="flex flex-wrap gap-2 items-center border border-purple-200 bg-white rounded-xl px-3 py-2.5 shadow-sm focus-within:border-purple-500 focus-within:ring-2 focus-within:ring-purple-100 transition min-h-12">
                  {skills.map((skill) => (
                    <span key={skill} className="flex items-center gap-1.5 bg-purple-50 text-purple-800 text-xs font-semibold px-3 py-1.5 rounded-lg border border-purple-100">
                      {skill}
                      <button type="button" onClick={() => removeSkill(skill)} className="text-purple-400 hover:text-purple-900 font-bold text-sm">×</button>
                    </span>
                  ))}
                  <input
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={addSkill}
                    placeholder={skills.length === 0 ? "Type a skill (e.g. Python) and press Enter" : "Add more..."}
                    className="flex-1 min-w-[150px] outline-none text-sm h-8 bg-transparent text-gray-800 placeholder:text-gray-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Current CGPA</label>
                  <input name="cgpa" type="number" step="0.01" min="0" max="4" defaultValue={userData?.cgpa} className={inputClass} placeholder="3.75" />
                </div>
                <div>
                  <label className={labelClass}>Resume Link (Drive/Dropbox)</label>
                  <input name="resumeLink" type="url" defaultValue={userData?.resumeLink} className={inputClass} placeholder="https://..." />
                </div>
              </div>
            </>
          )}

          {/* Teacher / Alumni fields */}
          {(role === "teacher" || role === "alumni") && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className={labelClass}>Company / Institution</label>
                <input name="company" defaultValue={userData?.company} className={inputClass} placeholder="e.g. Google / University" />
              </div>
              <div>
                <label className={labelClass}>Current Designation</label>
                <input name="designation" defaultValue={userData?.designation} className={inputClass} placeholder="e.g. Software Engineer / Professor" />
              </div>
              <div className="md:col-span-2">
                <label className={labelClass}>Interested Fields for Mentorship (comma separated)</label>
                <input
                  name="interestedFields"
                  defaultValue={userData?.interestedFields?.join(", ")}
                  placeholder="NLP, Robotics, Computer Vision, Career Guidance"
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {/* Submit Section */}
          <div className="flex justify-end pt-6 border-t border-purple-100">
            <button
              type="submit"
              disabled={saving}
              className="px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold rounded-xl transition shadow-md shadow-purple-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {saving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Saving Changes...
                </>
              ) : (
                "Save Profile Changes"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}