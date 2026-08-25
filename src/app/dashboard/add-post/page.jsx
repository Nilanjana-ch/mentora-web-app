"use client";

import React, { useState } from "react";
import { authClient } from "@/lib/auth-client";
import {
  X,
  Upload,
  PlusCircle,
  Sparkles,
  Loader2,
  Check,
  Building2,
  Briefcase,
  FileText,
  Calendar,
  Award,
  MapPin,
  Link2,
  ImageIcon,
} from "lucide-react";
import { addPost } from "../../../lib/api/post";

const departmentsList = [
  "Comp. Science",
  "Electronics",
  "Mathematics",
  "Mechanical",
];
const workModes = ["remote", "hybrid", "on-site"];

const CreateOpportunityForm = () => {
  const { data: session } = authClient.useSession();
  const [departments, setDepartments] = useState([]);
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");
  const [workMode, setWorkMode] = useState("on-site");
  const [coverImage, setCoverImage] = useState(null); // { url, preview }
  const [uploading, setUploading] = useState(false);
  const [errors, setErrors] = useState({});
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

  const removeSkill = (skill) => {
    setSkills((prev) => prev.filter((s) => s !== skill));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("image", file);

      const res = await fetch(process.env.NEXT_PUBLIC_IMGBB_API_URL, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (data.success) {
        setCoverImage({
          url: data.data.url,
          preview: data.data.display_url,
        });
      } else {
        alert("Image upload failed. Try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Image upload failed. Try again.");
    } finally {
      setUploading(false);
    }
  };

  const removeImage = () => setCoverImage(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    const newErrors = {};
    if (!data.category) newErrors.category = "Category is required";
    if (!data.title) newErrors.title = "Opportunity title is required";
    if (!data.organization)
      newErrors.organization = "Organization name is required";
    if (!data.description) newErrors.description = "Description is required";
    if (skills.length === 0) newErrors.skills = "At least one skill is required";
    if (departments.length === 0)
      newErrors.departments = "Select at least one department";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);

    const payload = {
      ...data,
      skills,
      eligibleDepartments: departments,
      workMode,
      coverImage: coverImage?.url || null,
      authorEmail: session?.user?.email,
      authorName: session?.user?.name,
      authorRole: session?.user?.role, // 'teacher' or 'alumni'
    };

    try {
      const result = await addPost(payload);

      if (result.insertedId) {
        alert("Opportunity published successfully!");
        e.target.reset();
        setSkills([]);
        setDepartments([]);
        setWorkMode("on-site");
        setCoverImage(null);
      } else {
        alert("Something went wrong. Try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Server error. Make sure backend is running.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (hasError) =>
    `w-full bg-white/95 border rounded-xl px-4 h-11 text-sm text-slate-800 font-medium placeholder:text-slate-400 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200/80 transition-all duration-200 ${
      hasError ? "border-red-400 bg-red-50/30" : "border-purple-100/90"
    }`;

  const labelClass = `text-xs md:text-sm font-bold text-slate-700 uppercase tracking-wide mb-2 flex items-center gap-2`;
  const errorClass = `text-xs font-semibold text-red-500 mt-1.5`;

  return (
    <div className="min-h-screen w-full relative bg-slate-50 overflow-hidden py-10 px-4 md:px-6">
      {/* ================= BACKGROUND GRAPHICS ================= */}
      {/* Aurora Ambient Lighting Glows */}
      <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-gradient-to-br from-purple-300/50 via-purple-200/40 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 -right-32 w-[420px] h-[420px] rounded-full bg-gradient-to-tl from-indigo-200/40 via-purple-200/30 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-1/3 w-[380px] h-[380px] rounded-full bg-purple-100/60 blur-3xl pointer-events-none" />

      {/* SVG Grid Overlay Pattern */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage: `radial-gradient(#9333ea 0.75px, transparent 0.75px)`,
          backgroundSize: "24px 24px"
        }}
      />
      {/* ======================================================= */}

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Form Header */}
        <div className="mb-6 pb-4 border-b border-purple-200/60 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="p-3.5 rounded-2xl bg-white/90 text-purple-600 shadow-xs border border-purple-200/70 backdrop-blur-md">
              <PlusCircle className="w-6 h-6" strokeWidth={2.2} />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
                Post New Opportunity
                <span className="bg-purple-100 text-purple-700 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-purple-200">
                  Faculty & Alumni
                </span>
              </h1>
              <p className="text-sm text-slate-500 font-medium mt-0.5">
                Publish lab positions, internships, or project collaborations for students.
              </p>
            </div>
          </div>
        </div>

        {/* Main Form Container (Glassmorphic Card) */}
        <div className="bg-white/85 backdrop-blur-md border border-purple-200/70 rounded-3xl p-6 md:p-8 shadow-sm relative overflow-hidden">
          {/* Subtle Top Right Card Accent */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-purple-100/60 to-transparent rounded-bl-full pointer-events-none" />

          <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
            {/* Category & Title */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className={labelClass}>
                  <Briefcase className="w-4 h-4 text-purple-600" />
                  Category *
                </label>
                <select
                  name="category"
                  defaultValue=""
                  className={`${inputClass(errors.category)} font-medium`}
                >
                  <option value="" disabled>
                    Select category
                  </option>
                  <option value="research-lab">Research Lab</option>
                  <option value="internship">Internship</option>
                  <option value="full-time">Full-time Role</option>
                  <option value="project">Project Collaboration</option>
                </select>
                {errors.category && (
                  <p className={errorClass}>{errors.category}</p>
                )}
              </div>

              <div>
                <label className={labelClass}>
                  <Sparkles className="w-4 h-4 text-purple-600" />
                  Opportunity Title *
                </label>
                <input
                  name="title"
                  placeholder="e.g. Lead Research Assistant in Neural Robotics"
                  className={inputClass(errors.title)}
                />
                {errors.title && <p className={errorClass}>{errors.title}</p>}
              </div>
            </div>

            {/* Organization */}
            <div>
              <label className={labelClass}>
                <Building2 className="w-4 h-4 text-purple-600" />
                Organization / Department / Lab Name *
              </label>
              <input
                name="organization"
                placeholder="e.g. Cognitive Systems Lab, Stanford University"
                className={inputClass(errors.organization)}
              />
              {errors.organization && (
                <p className={errorClass}>{errors.organization}</p>
              )}
            </div>

            {/* Description */}
            <div>
              <label className={labelClass}>
                <FileText className="w-4 h-4 text-purple-600" />
                Detailed Description *
              </label>
              <textarea
                name="description"
                rows={4}
                placeholder="Describe the responsibilities, project scope, and what the ideal candidate looks like..."
                className={`w-full bg-white/95 border rounded-xl p-4 text-sm font-medium text-slate-800 placeholder:text-slate-400 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200/80 transition-all duration-200 resize-none ${
                  errors.description
                    ? "border-red-400 bg-red-50/30"
                    : "border-purple-100/90"
                }`}
              />
              {errors.description && (
                <p className={errorClass}>{errors.description}</p>
              )}
            </div>

            {/* Required Skills */}
            <div>
              <label className={labelClass}>
                <Award className="w-4 h-4 text-purple-600" />
                Required Skills * (Press Enter to add)
              </label>
              <div
                className={`flex flex-wrap gap-2 items-center border rounded-xl p-3 bg-white/95 transition-all duration-200 ${
                  errors.skills
                    ? "border-red-400 bg-red-50/30"
                    : "border-purple-100/90 focus-within:border-purple-500 focus-within:ring-2 focus-within:ring-purple-200/80"
                }`}
              >
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="flex items-center gap-1.5 bg-purple-100 text-purple-800 text-xs font-semibold px-3 py-1 rounded-lg border border-purple-200/70"
                  >
                    {skill}
                    <X
                      size={14}
                      className="cursor-pointer text-purple-600 hover:text-purple-900 transition-colors"
                      onClick={() => removeSkill(skill)}
                    />
                  </span>
                ))}
                <input
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={addSkill}
                  placeholder={
                    skills.length === 0 ? "Type skill & press Enter..." : "Add more..."
                  }
                  className="flex-1 min-w-[150px] outline-none text-sm font-medium bg-transparent h-8 text-slate-800 placeholder:text-slate-400 px-1"
                />
              </div>
              {errors.skills && <p className={errorClass}>{errors.skills}</p>}
            </div>

            {/* Departments & Secondary Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Eligible Departments */}
              <div className="p-4 bg-purple-50/50 border border-purple-200/60 rounded-xl">
                <label className={labelClass}>Eligible Departments *</label>
                <div className="grid grid-cols-2 gap-2.5 mt-2">
                  {departmentsList.map((item) => {
                    const checked = departments.includes(item);
                    return (
                      <label
                        key={item}
                        className={`flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer border text-xs md:text-sm font-medium transition-all duration-150 ${
                          checked
                            ? "bg-purple-600 text-white border-purple-600 font-semibold shadow-xs"
                            : "bg-white text-slate-700 border-purple-100 hover:border-purple-300"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleDepartment(item)}
                          className="w-4 h-4 accent-purple-600 rounded"
                        />
                        <span className="truncate">{item}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.departments && (
                  <p className={errorClass}>{errors.departments}</p>
                )}
              </div>

              {/* CGPA & Deadline */}
              <div className="space-y-4">
                <div>
                  <label className={labelClass}>Min. CGPA (optional)</label>
                  <input
                    name="minCGPA"
                    type="number"
                    step="0.01"
                    placeholder="e.g. 3.25"
                    className={inputClass(false)}
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    <Calendar className="w-4 h-4 text-purple-600" />
                    Application Deadline
                  </label>
                  <input
                    name="deadline"
                    type="date"
                    className={inputClass(false)}
                  />
                </div>
              </div>
            </div>

            {/* Work Mode */}
            <div>
              <label className={labelClass}>Work Mode</label>
              <div className="grid grid-cols-3 gap-3 mt-1">
                {workModes.map((mode) => {
                  const isActive = workMode === mode;
                  return (
                    <button
                      type="button"
                      key={mode}
                      onClick={() => setWorkMode(mode)}
                      className={`h-11 rounded-xl text-xs md:text-sm font-semibold border capitalize transition-all duration-200 flex items-center justify-center gap-1.5 ${
                        isActive
                          ? "bg-purple-600 text-white border-purple-600 shadow-xs"
                          : "bg-white text-slate-700 border-purple-100 hover:border-purple-300 hover:bg-purple-50/40"
                      }`}
                    >
                      {isActive && <Check className="w-4 h-4" />}
                      {mode}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Location & External Link */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className={labelClass}>
                  <MapPin className="w-4 h-4 text-purple-600" />
                  Office Location
                </label>
                <input
                  name="location"
                  placeholder="e.g. Palo Alto, CA or Building A, Rm 302"
                  className={inputClass(false)}
                />
              </div>
              <div>
                <label className={labelClass}>
                  <Link2 className="w-4 h-4 text-purple-600" />
                  External Link (optional)
                </label>
                <input
                  name="externalLink"
                  placeholder="https://lab-portal.university.edu"
                  className={inputClass(false)}
                />
              </div>
            </div>

            {/* Cover Image Upload */}
            <div>
              <label className={labelClass}>
                <ImageIcon className="w-4 h-4 text-purple-600" />
                Cover Image (optional)
              </label>
              {!coverImage ? (
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-purple-200 rounded-2xl cursor-pointer hover:border-purple-400 hover:bg-purple-50/50 transition-all duration-200 bg-white/60">
                  <div className="flex flex-col items-center gap-2 p-3 text-center">
                    {uploading ? (
                      <Loader2 className="w-6 h-6 text-purple-600 animate-spin" />
                    ) : (
                      <>
                        <Upload size={22} className="text-purple-600" />
                        <p className="text-sm font-semibold text-slate-700">
                          Click to upload cover image
                        </p>
                        <p className="text-xs text-slate-400">
                          PNG, JPG, or WEBP (Direct link upload)
                        </p>
                      </>
                    )}
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    disabled={uploading}
                  />
                </label>
              ) : (
                <div className="relative w-44 group">
                  <img
                    src={coverImage.preview}
                    alt="cover preview"
                    className="w-full h-28 object-cover rounded-xl border border-purple-200 shadow-2xs"
                  />
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center shadow-xs transition-transform hover:scale-110"
                  >
                    <X size={14} />
                  </button>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-3 border-t border-purple-200/60 flex justify-end">
              <button
                type="submit"
                disabled={submitting || uploading}
                className="w-full md:w-auto bg-purple-600 hover:bg-purple-700 active:scale-[0.98] text-white text-sm font-bold px-8 py-3.5 rounded-xl transition-all duration-200 shadow-sm flex items-center justify-center gap-2.5 disabled:opacity-60 cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Publishing Opportunity...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Publish Opportunity</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateOpportunityForm;