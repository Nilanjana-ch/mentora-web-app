"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api/client";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const TIMEZONES = [
  "Asia/Dhaka", "Asia/Kolkata", "Asia/Dubai", "Asia/Singapore", "Asia/Tokyo",
  "Europe/London", "Europe/Berlin", "America/New_York", "America/Los_Angeles", "UTC",
];
const DEFAULTS = { digestFrequency: "off", digestTime: "09:00", digestDay: 0, digestTimezone: "Asia/Dhaka" };

const inputClass =
  "w-full border border-purple-200 bg-white rounded-xl px-4 h-11 text-sm text-gray-800 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition";
const labelClass = "text-sm font-semibold text-gray-700 mb-1.5 block";

function summary(s) {
  if (s.digestFrequency === "off") return "Digest is off. You will not receive emails.";
  const when =
    s.digestFrequency === "daily" ? "Every day"
    : s.digestFrequency === "weekly" ? `Every ${DAYS[s.digestDay]}`
    : "1st of every month";
  return `${when} at ${s.digestTime} (${s.digestTimezone})`;
}

export default function DigestSettings() {
  const [saved, setSaved] = useState(DEFAULTS);
  const [form, setForm] = useState(DEFAULTS);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null); // { type: 'ok' | 'err', text }

  useEffect(() => {
    apiFetch("/me/digest")
      .then((d) => {
        const v = { ...DEFAULTS, ...d };
        setSaved(v);
        setForm(v);
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  // Esc diye modal bondho
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const openModal = () => {
    setForm(saved);
    setMsg(null);
    setOpen(true);
  };

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const off = form.digestFrequency === "off";

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      const payload = {
        digestFrequency: form.digestFrequency,
        digestTime: form.digestTime,
        digestDay: Number(form.digestDay),
        digestTimezone: form.digestTimezone,
      };
      await apiFetch("/me/digest", { method: "PATCH", body: payload });
      setSaved(payload);
      setMsg({ type: "ok", text: "Saved!" });
      setTimeout(() => setOpen(false), 700);
    } catch (err) {
      setMsg({ type: "err", text: err.message || "Could not save." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      {/* ---- Card (profile page-e ja dekhay) ---- */}
      <div className="bg-white/95 backdrop-blur-sm border border-purple-100 rounded-3xl p-6 md:p-8 shadow-lg shadow-purple-950/5 flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center text-xl">
            ✉
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Email Digest</h3>
            <p className="text-sm text-gray-500 mt-0.5">
              {loading ? "Loading..." : summary(saved)}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={openModal}
          disabled={loading}
          className="px-5 py-2.5 border border-purple-300 text-purple-700 hover:bg-purple-50 text-sm font-semibold rounded-xl transition disabled:opacity-50"
        >
          Edit schedule
        </button>
      </div>

      {/* ---- Modal ---- */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/50 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <form
            onSubmit={save}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 md:p-8 space-y-5"
          >
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-950">Email Digest</h2>
                <p className="text-sm text-gray-500 mt-1">
                  Get a summary of your supervised students and pending requests.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-gray-400 hover:text-gray-900 text-2xl leading-none"
                aria-label="Close"
              >
                ×
              </button>
            </div>

            {/* Frequency: 4 ta pill button */}
            <div>
              <label className={labelClass}>How often</label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  ["off", "Off"],
                  ["daily", "Daily"],
                  ["weekly", "Weekly"],
                  ["monthly", "Monthly"],
                ].map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => set("digestFrequency", val)}
                    className={`h-10 rounded-xl text-sm font-semibold border transition ${
                      form.digestFrequency === val
                        ? "bg-purple-600 border-purple-600 text-white shadow-md shadow-purple-500/20"
                        : "bg-white border-purple-200 text-gray-700 hover:bg-purple-50"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {form.digestFrequency === "weekly" && (
              <div>
                <label className={labelClass}>Day of the week</label>
                <select
                  className={inputClass}
                  value={form.digestDay}
                  onChange={(e) => set("digestDay", e.target.value)}
                >
                  {DAYS.map((d, i) => (
                    <option key={d} value={i}>{d}</option>
                  ))}
                </select>
              </div>
            )}

            {form.digestFrequency === "monthly" && (
              <p className="text-xs text-purple-700 bg-purple-50 rounded-lg px-3 py-2">
                Monthly digest is sent on the 1st of every month.
              </p>
            )}

            {!off && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Time</label>
                  <input
                    type="time"
                    className={inputClass}
                    value={form.digestTime}
                    onChange={(e) => set("digestTime", e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className={labelClass}>Timezone</label>
                  <select
                    className={inputClass}
                    value={form.digestTimezone}
                    onChange={(e) => set("digestTimezone", e.target.value)}
                  >
                    {TIMEZONES.map((tz) => (
                      <option key={tz} value={tz}>{tz}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Live preview */}
            <div className="text-sm bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-gray-600">
              {summary(form)}
            </div>

            {msg && (
              <p className={`text-sm font-medium ${msg.type === "ok" ? "text-green-600" : "text-red-600"}`}>
                {msg.text}
              </p>
            )}

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="px-5 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100 rounded-xl transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold rounded-xl transition shadow-md shadow-purple-500/20 disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}