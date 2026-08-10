"use client";



import React, { useState } from "react";

import { authClient } from "@/lib/auth-client";

import { X, Upload } from "lucide-react";

import { addPost } from "../../../lib/api/post";

// import { addPost } from "@/lib/api/posts";





const departmentsList = ["Comp. Science", "Electronics", "Mathematics", "Mechanical"];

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



      setCoverImage({

        url: data.data.url,

        preview: data.data.display_url,

      });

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

    if (!data.organization) newErrors.organization = "Organization name is required";

    if (!data.description) newErrors.description = "Description is required";

    if (skills.length === 0) newErrors.skills = "At least one skill is required";

    if (departments.length === 0) newErrors.departments = "Select at least one department";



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

        alert("Opportunity published!"); // eita pore toast diye replace koro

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



  const inputClass = `w-full border rounded-lg px-4 h-12 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-ring transition`;

  const labelClass = `text-sm font-semibold text-foreground mb-1 block`;

  const errorClass = `text-xs text-red-500 mt-1`;



  return (

    <div className="min-h-screen bg-background py-10 px-4">

      <div className="max-w-4xl mx-auto bg-card border border-border rounded-xl p-8 shadow-sm">

        <form onSubmit={handleSubmit} className="space-y-6">



          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>

              <label className={labelClass}>Category</label>

              <select name="category" defaultValue="" className={`${inputClass} ${errors.category ? "border-red-400" : "border-border"} bg-card`}>

                <option value="" disabled>Select category</option>

                <option value="research-lab">Research Lab</option>

                <option value="internship">Internship</option>

                <option value="full-time">Full-time Role</option>

                <option value="project">Project Collaboration</option>

              </select>

              {errors.category && <p className={errorClass}>{errors.category}</p>}

            </div>

            <div>

              <label className={labelClass}>Opportunity Title</label>

              <input name="title" placeholder="Lead Research Assistant in Neural Robotics" className={`${inputClass} ${errors.title ? "border-red-400" : "border-border"}`} />

              {errors.title && <p className={errorClass}>{errors.title}</p>}

            </div>

          </div>



          <div>

            <label className={labelClass}>Organization / Department / Lab Name</label>

            <input name="organization" placeholder="Cognitive Systems Lab, Stanford University" className={`${inputClass} ${errors.organization ? "border-red-400" : "border-border"}`} />

            {errors.organization && <p className={errorClass}>{errors.organization}</p>}

          </div>



          <div>

            <label className={labelClass}>Detailed Description</label>

            <textarea

              name="description"

              rows={4}

              placeholder="Describe the responsibilities, project scope, and what the ideal candidate looks like..."

              className={`w-full border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-ring transition resize-none ${errors.description ? "border-red-400" : "border-border"}`}

            />

            {errors.description && <p className={errorClass}>{errors.description}</p>}

          </div>



          <div>

            <label className={labelClass}>Required Skills</label>

            <div className={`flex flex-wrap gap-2 items-center border rounded-lg px-3 py-2 ${errors.skills ? "border-red-400" : "border-border"}`}>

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

            {errors.skills && <p className={errorClass}>{errors.skills}</p>}

          </div>



          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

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

              {errors.departments && <p className={errorClass}>{errors.departments}</p>}

            </div>

            <div className="space-y-4">

              <div>

                <label className={labelClass}>Min. CGPA (optional)</label>

                <input name="minCGPA" type="number" step="0.01" placeholder="3.00" className={`${inputClass} border-border`} />

              </div>

              <div>

                <label className={labelClass}>Application Deadline</label>

                <input name="deadline" type="date" className={`${inputClass} border-border`} />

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

                  className={`h-12 rounded-lg text-sm font-medium border capitalize transition

                    ${workMode === mode ? "bg-blue-600 text-white border-blue-600" : "bg-card text-foreground border-border"}`}

                >

                  {mode}

                </button>

              ))}

            </div>

          </div>



          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>

              <label className={labelClass}>Office Location</label>

              <input name="location" placeholder="Palo Alto, CA" className={`${inputClass} border-border`} />

            </div>

            <div>

              <label className={labelClass}>External Link (optional)</label>

              <input name="externalLink" placeholder="https://lab-portal.university.edu" className={`${inputClass} border-border`} />

            </div>

          </div>



          <div>

            <label className={labelClass}>Cover Image (optional)</label>

            {!coverImage ? (

              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-xl cursor-pointer hover:border-blue-400 hover:bg-blue-50/30 transition">

                <div className="flex flex-col items-center gap-2">

                  {uploading ? (

                    <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />

                  ) : (

                    <>

                      <Upload size={22} className="text-gray-400" />

                      <p className="text-sm text-gray-500">Click to upload image</p>

                      <p className="text-xs text-gray-400">PNG, JPG, WEBP</p>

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

              <div className="relative w-40 group">

                <img src={coverImage.preview} alt="cover preview" className="w-full h-32 object-cover rounded-lg border border-border" />

                <button

                  type="button"

                  onClick={removeImage}

                  className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition"

                >

                  <X size={12} />

                </button>

              </div>

            )}

          </div>



          <div>

            <button

              type="submit"

              disabled={submitting || uploading}

              className="bg-black text-white text-sm font-semibold px-8 py-3 rounded-lg hover:bg-gray-800 transition disabled:opacity-50"

            >

              {submitting ? "Publishing..." : "Publish Opportunity"}

            </button>

          </div>



        </form>

      </div>

    </div>

  );

};



export default CreateOpportunityForm;