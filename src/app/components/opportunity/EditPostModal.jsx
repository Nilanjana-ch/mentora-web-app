"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { toast } from "@heroui/react";
import { updatePost } from "../../../lib/api/post";

const departmentsList = ["Comp. Science", "Electronics", "Mathematics", "Mechanical"];
const workModes = ["remote", "hybrid", "on-site"];

export default function EditPostModal({ post, onClose, onUpdated }) {
  const [departments, setDepartments] = useState(post.eligibleDepartments || []);
  const [skills, setSkills] = useState(post.skills || []);
  const [skillInput, setSkillInput] = useState("");
  const [workMode, setWorkMode] = useState(post.workMode || "on-site");
  const [submitting, setSubmitting] = useState(false);

  const toggleDepartment = (item) => {
    setDepartments((prev) =>
      prev.includes(item) ? prev.filter((d) => d !== item) : [...prev, item]
    );
  };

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

    setSubmitting(true);
    try {
      const result = await updatePost(post._id, {
        ...data,
        skills,
        eligibleDepartments: departments,
        workMode,
      });
      if (result.modifiedCount > 0 || result.matchedCount > 0) {
        toast.success("Opportunity updated!");
        onUpdated?.({ ...post, ...data, skills, eligibleDepartments: departments, workMode });
        onClose();
      } else {
        alert("Nothing changed.");
      }
    } catch (err) {
      console.error(err);
      alert(err.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = `w-full border rounded-lg px-4 h-12 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-ring transition border-border`;
  const labelClass = `text-sm font-semibold text-foreground mb-1 block`;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center px-4 py-8 overflow-y-auto">
      <div className="bg-card rounded-2xl p-8 w-full max-w-2xl shadow-2xl relative my-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-muted-foreground hover:text-foreground"
        >
          <X size={20} />
        </button>

        <h2 className="text-xl font-bold text-foreground mb-6">Edit Opportunity</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Category</label>
              <select name="category" defaultValue={post.category} className={`${inputClass} bg-card`}>
                <option value="research-lab">Research Lab</option>
                <option value="internship">Internship</option>
                <option value="full-time">Full-time Role</option>
                <option value="project">Project Collaboration</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Opportunity Title</label>
              <input name="title" defaultValue={post.title} className={inputClass} required />
            </div>
          </div>

          <div>
            <label className={labelClass}>Organization / Department / Lab</label>
            <input name="organization" defaultValue={post.organization} className={inputClass} required />
          </div>

          <div>
            <label className={labelClass}>Description</label>
            <textarea
              name="description"
              defaultValue={post.description}
              rows={4}
              className="w-full border border-border rounded-lg px-4 py-3 text-sm text-foreground outline-none focus:border-ring transition resize-none"
              required
            />
          </div>

          <div>
            <label className={labelClass}>Required Skills</label>
            <div className="flex flex-wrap gap-2 items-center border border-border rounded-lg px-3 py-2">
              {skills.map((skill) => (
                <span key={skill} className="flex items-center gap-1 bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-md">
                  {skill}
                  <X size={12} className="cursor-pointer" onClick={() => removeSkill(skill)} />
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Eligible Departments</label>
              <div className="grid grid-cols-2 gap-y-2 gap-x-2 mt-1">
                {departmentsList.map((item) => (
                  <label key={item} className="flex items-center gap-2 cursor-pointer text-sm text-foreground">
                    <input
                      type="checkbox"
                      checked={departments.includes(item)}
                      onChange={() => toggleDepartment(item)}
                      className="w-4 h-4 accent-blue-600"
                    />
                    {item}
                  </label>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <label className={labelClass}>Min. CGPA</label>
                <input name="minCGPA" type="number" step="0.01" defaultValue={post.minCGPA} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Application Deadline</label>
                <input name="deadline" type="date" defaultValue={post.deadline} className={inputClass} />
              </div>
            </div>
          </div>

          <div>
            <label className={labelClass}>Work Mode</label>
            <div className="grid grid-cols-3 gap-3 mt-1">
              {workModes.map((mode) => (
                <button
                  type="button"
                  key={mode}
                  onClick={() => setWorkMode(mode)}
                  className={`h-11 rounded-lg text-sm font-medium border capitalize transition
                    ${workMode === mode ? "bg-blue-600 text-white border-blue-600" : "bg-card text-foreground border-border"}`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Office Location</label>
              <input name="location" defaultValue={post.location} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>External Link</label>
              <input name="externalLink" defaultValue={post.externalLink} className={inputClass} />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="px-6 py-2.5 border border-border text-sm text-muted-foreground rounded-lg hover:bg-muted transition">
              Cancel
            </button>
            <button type="submit" disabled={submitting} className="px-6 py-2.5 bg-black text-white text-sm font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50">
              {submitting ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}