'use client';


import { useState } from "react";
import { authClient } from "@/lib/auth-client";
// import { Check, Eye, EyeSlash } from "@gravity-ui/icons";
import { Check, Eye, EyeOff as EyeSlash } from "lucide-react";
import { Button, FieldError, Form, Input, Label, TextField } from "@heroui/react";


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
        // Route to your dashboard/home page after login
        window.location.href = "/";
      }
    } catch {
      setStatus({ type: "error", message: "Network error. Check your connection and try again." });
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <section className="w-full min-h-screen bg-[#f8f9fa] flex items-center justify-center px-4 py-12">
      {status.type && (
        <div
          className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl border max-w-sm shadow-sm ${
            status.type === "success"
              ? "bg-green-50 border-green-200 text-green-700"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          <span className="text-sm font-medium">{status.message}</span>
          <button
            type="button"
            onClick={() => setStatus({ type: null, message: "" })}
            className="ml-auto text-xs font-bold hover:opacity-70"
          >
            ✕
          </button>
        </div>
      )}


      <div className="w-full max-w-[420px] bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-100 space-y-6">
        <div className="text-center space-y-1.5">
          <h1 className="text-2xl font-bold text-gray-900">Welcome back</h1>
          <p className="text-sm text-gray-500">Log in to your Interhive account</p>
        </div>


        <Form className="flex flex-col gap-4" onSubmit={onSubmit}>
          {/* Email */}
          <TextField
            isRequired
            name="email"
            type="email"
            validate={(value) =>
              !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value) ? "Please enter a valid email address" : null
            }
          >
            <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Email</Label>
            <Input
              name="email"
              placeholder="you@example.com"
              disabled={isLoading}
              className="w-full h-12 rounded-xl bg-white border border-gray-200 px-4 mt-1 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-all disabled:opacity-50"
            />
            <FieldError className="text-xs text-red-600 mt-1" />
          </TextField>


          {/* Password */}
          <TextField isRequired name="password" type={showPassword ? "text" : "password"}>
            <div className="flex items-center justify-between">
              <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Password</Label>
              <a href="/auth/forgot-password" className="text-xs text-gray-500 hover:text-gray-900 hover:underline">
                Forgot password?
              </a>
            </div>
            <div className="relative mt-1">
              <Input
                name="password"
                placeholder="Enter your password"
                disabled={isLoading}
                className="w-full h-12 rounded-xl bg-white border border-gray-200 pl-4 pr-12 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-all disabled:opacity-50"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showPassword ? <EyeSlash className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <FieldError className="text-xs text-red-600 mt-1" />
          </TextField>


          {/* Submit */}
          <Button
            type="submit"
            isDisabled={isLoading}
            className="w-full h-12 rounded-xl bg-gray-900 text-white font-medium text-sm hover:bg-black active:scale-[0.99] transition-all mt-2 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <Check className="h-4 w-4" />
            {isLoading ? "Logging in..." : "Log in"}
          </Button>
        </Form>


        <p className="text-center text-sm text-gray-500">
          Don&apos;t have an account?{" "}
          <a href="/auth/signup" className="text-gray-900 font-medium hover:underline">
            Sign up
          </a>
        </p>
      </div>
    </section>
  );
};


export default SigninPage;

