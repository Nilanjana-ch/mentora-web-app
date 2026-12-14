"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
// import DigestSettings from "@/app/components/profile/DigestSettings";
import { getUserByEmail, updateUser } from "@/lib/api/users";
import DigestSettings from "./DigestSettings";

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
          cgpa: data.cgpa,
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
  alert("Profile updated!");
} else {
  alert("Nothing changed.");
}
    } catch (err) {
      console.error(err);
      alert(err.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const inputClass = `w-full border border-border rounded-lg px-4 h-11 text-sm text-foreground outline-none focus:border-ring transition`;
  const labelClass = `text-sm font-semibold text-foreground mb-1 block`;

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-foreground mb-1">My Profile</h1>
      <p className="text-sm text-muted-foreground mb-6 capitalize">{role} Account</p>

      <form onSubmit={handleSubmit} className="bg-card border border-border rounded-xl p-6 space-y-5">
        {/* Avatar + Email (read-only) */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xl font-bold">
            {session?.user?.name?.charAt(0)}
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">{session?.user?.email}</p>
            <p className="text-xs text-muted-foreground">Email cannot be changed</p>
          </div>
        </div>

        {/* Name */}
        <div>
          <label className={labelClass}>Full Name</label>
          <input name="name" defaultValue={userData?.name || session?.user?.name} className={inputClass} required />
        </div>

        {/* Student fields */}
        {role === "student" && (
          <>
            <div className="grid grid-cols-2 gap-4">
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
              <label className={labelClass}>Skills</label>
              <div className="flex flex-wrap gap-2 items-center border border-border rounded-lg px-3 py-2">
                {skills.map((skill) => (
                  <span key={skill} className="flex items-center gap-1 bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-md">
                    {skill}
                    <button type="button" onClick={() => removeSkill(skill)} className="text-blue-700">×</button>
                  </span>
                ))}
                <input
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={addSkill}
                  placeholder="Add skill..."
                  className="flex-1 min-w-[100px] outline-none text-sm h-8"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>CGPA</label>
                <input name="cgpa" type="number" step="0.01" defaultValue={userData?.cgpa} className={inputClass} placeholder="3.75" />
              </div>
              <div>
                <label className={labelClass}>Resume Link</label>
                <input name="resumeLink" defaultValue={userData?.resumeLink} className={inputClass} placeholder="https://..." />
              </div>
            </div>
          </>
        )}

        {/* Teacher / Alumni fields */}
        {(role === "teacher" || role === "alumni") && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Company / Institution</label>
              <input name="company" defaultValue={userData?.company} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Designation</label>
              <input name="designation" defaultValue={userData?.designation} className={inputClass} />
            </div>
            <div className="col-span-2">
              <label className={labelClass}>Interested Fields (comma separated)</label>
              <input
                name="interestedFields"
                defaultValue={userData?.interestedFields?.join(", ")}
                placeholder="NLP, Robotics, Computer Vision"
                className={inputClass}
              />
            </div>
          </div>
        )}

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 bg-black text-white text-sm font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
{/* add this part for new setting */}
      {(role === "teacher" || role === "alumni") && (
        <div className="mt-6">
          <DigestSettings />
        </div>
      )}

    </div>
  );
}