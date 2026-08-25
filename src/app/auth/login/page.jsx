'use client';

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { authClient } from "@/lib/auth-client";
import { Check, Eye, EyeOff as EyeSlash, Sparkles, AlertCircle } from "lucide-react";

const SigninPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState({ type: null, message: "" });
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const userData = Object.fromEntries(formData.entries());

    setStatus({ type: null, message: "" });
    setIsLoading(true);

    try {
      const { data, error } = await authClient.signIn.email({
        email: userData.email,
        password: userData.password,
      });

      if (error) {
        setStatus({ type: "error", message: error.message || "Invalid email or password." });
      } else {
        setStatus({ type: "success", message: "Logged in successfully. Redirecting..." });
        window.location.href = "/";
      }
    } catch {
      setStatus({ type: "error", message: "Network error. Check your connection and try again." });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: '/',
    });
  };

  return (
    <section className="relative w-full min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50/50 flex items-center justify-center px-4 py-12 overflow-hidden">
      {/* Aesthetic Lavender Ambient Orbs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-purple-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-indigo-200/40 rounded-full blur-3xl pointer-events-none" />

      {/* Floating Status Toast */}
      <AnimatePresence>
        {status.type && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-2xl border backdrop-blur-md max-w-sm shadow-lg ${
              status.type === "success"
                ? "bg-purple-900/90 border-purple-700 text-purple-100"
                : "bg-red-900/90 border-red-700 text-red-100"
            }`}
          >
            {status.type === "success" ? (
              <Sparkles className="h-4 w-4 text-purple-300" />
            ) : (
              <AlertCircle className="h-4 w-4 text-red-300" />
            )}
            <span className="text-sm font-medium">{status.message}</span>
            <button
              type="button"
              onClick={() => setStatus({ type: null, message: "" })}
              className="ml-auto text-xs font-bold hover:opacity-70 text-purple-200"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Glassmorphic Lavender Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-[420px] bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-[0_20px_50px_rgba(147,51,234,0.08)] border border-purple-100 space-y-6 relative z-10"
      >
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-purple-100/60 text-purple-600 mb-2">
            <Sparkles className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Welcome back</h1>
          <p className="text-sm text-purple-900/60 font-medium">Log in to your Mentora account</p>
        </div>

        {/* Form */}
        <form className="flex flex-col gap-4" onSubmit={onSubmit}>
          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-purple-900/70 uppercase tracking-wider">
              Email
            </label>
            <input
              required
              name="email"
              type="email"
              placeholder="you@example.com"
              disabled={isLoading}
              className="w-full h-12 rounded-2xl bg-purple-50/40 border border-purple-100 px-4 text-sm text-gray-900 placeholder-purple-300 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all disabled:opacity-50"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-bold text-purple-900/70 uppercase tracking-wider">
                Password
              </label>
              <a href="/auth/forgot-password" className="text-xs font-semibold text-purple-600 hover:text-purple-800 transition-colors">
                Forgot password?
              </a>
            </div>
            <div className="relative">
              <input
                required
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                disabled={isLoading}
                className="w-full h-12 rounded-2xl bg-purple-50/40 border border-purple-100 pl-4 pr-12 text-sm text-gray-900 placeholder-purple-300 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all disabled:opacity-50"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-purple-400 hover:text-purple-600 transition-colors"
              >
                {showPassword ? <EyeSlash className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Log In Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-12 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold text-sm shadow-md shadow-purple-500/20 hover:shadow-lg hover:shadow-purple-500/30 active:scale-[0.98] transition-all mt-2 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <Check className="h-4 w-4" />
            {isLoading ? "Logging in..." : "Log in"}
          </button>
        </form>

        {/* Divider */}
        <div className="relative flex items-center justify-center">
          <div className="w-full border-t border-purple-100" />
          <span className="absolute bg-white px-3 text-xs font-medium text-purple-400">or</span>
        </div>

        {/* Google Button */}
        <button
          onClick={handleGoogleLogin}
          type="button"
          disabled={isLoading}
          className="w-full h-12 rounded-2xl bg-white border border-purple-100 text-gray-700 font-semibold text-sm hover:bg-purple-50/50 hover:border-purple-200 active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-3 shadow-sm"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Continue with Google
        </button>

        {/* Footer */}
        <p className="text-center text-sm text-purple-900/60 font-medium">
          Don&apos;t have an account?{" "}
          <a href="/auth/signup" className="text-purple-600 font-bold hover:text-purple-800 hover:underline transition-colors">
            Sign up
          </a>
        </p>
      </motion.div>
    </section>
  );
};

export default SigninPage;