'use client';

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { Check, Eye, EyeOff as EyeSlash } from "lucide-react";
import { Button, Description, FieldError, Form, Input, Label, TextField } from "@heroui/react";

const SignUpPage = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("Student");
  const [status, setStatus] = useState({ type: null, message: "" });
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const userData = Object.fromEntries(formData.entries());

    setStatus({ type: null, message: "" });
    setIsLoading(true);

    try {
      const { data, error } = await authClient.signUp.email({
        name: userData.name,
        email: userData.email,
        password: userData.password,
        image: userData.userImg || undefined,
        role: role, // সিলেক্ট করা রোল এখানে পাস করা হচ্ছে
      });

      if (error) {
        setStatus({ type: "error", message: error.message || "Something went wrong. Please try again." });
      } else {
        setStatus({ type: "success", message: "Account created. Welcome aboard!" });
        e.target.reset();
        // সফলভাবে সাইন আপ হওয়ার পর সরাসরি হোমপেজে বা ড্যাশবোর্ডে রিডাইরেক্ট করে দিতে পারেন
        setTimeout(() => {
          router.push("/");
        }, 1000);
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
          <h1 className="text-2xl font-bold text-gray-900">Create your account</h1>
          <p className="text-sm text-gray-500">Join the Interhive marketplace</p>
        </div>

        <Form className="flex flex-col gap-4" onSubmit={onSubmit}>
          {/* Name */}
          <TextField
            isRequired
            name="name"
            validate={(value) => (value.length < 3 ? "Name must be at least 3 characters" : null)}
          >
            <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Name</Label>
            <Input
              name="name"
              placeholder="Your full name"
              disabled={isLoading}
              className="w-full h-12 rounded-xl bg-white border border-gray-200 px-4 mt-1 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-all disabled:opacity-50"
            />
            <FieldError className="text-xs text-red-600 mt-1" />
          </TextField>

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

          {/* Photo URL */}
          <TextField name="userImg">
            <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Photo URL <span className="normal-case text-gray-400">(optional)</span>
            </Label>
            <Input
              name="userImg"
              placeholder="Direct image link or ImgBB URL"
              disabled={isLoading}
              className="w-full h-12 rounded-xl bg-white border border-gray-200 px-4 mt-1 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-all disabled:opacity-50"
            />
            <FieldError className="text-xs text-red-600 mt-1" />
          </TextField>

          {/* Password */}
          <TextField
            isRequired
            minLength={8}
            name="password"
            type={showPassword ? "text" : "password"}
            validate={(value) => {
              if (value.length < 8) return "Password must be at least 8 characters";
              if (!/[A-Z]/.test(value)) return "Must contain at least one uppercase letter";
              if (!/[0-9]/.test(value)) return "Must contain at least one number";
              return null;
            }}
          >
            <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Password</Label>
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
            <Description className="text-xs text-gray-400 mt-1">
              At least 8 characters, 1 uppercase letter, 1 number
            </Description>
            <FieldError className="text-xs text-red-600 mt-1" />
          </TextField>

          {/* Role selector */}
          <div className="flex flex-col gap-2 pt-1">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Register as</label>
            <div className="flex items-center gap-6">
              {["Student", "Teacher/Alumni"].map((option) => (
                <label key={option} className="flex items-center gap-2.5 cursor-pointer group">
                  <input
                    type="radio"
                    name="role"
                    value={option}
                    checked={role === option}
                    onChange={() => setRole(option)}
                    className="sr-only"
                  />
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                      role === option ? "border-gray-900 bg-gray-900" : "border-gray-300 bg-white group-hover:border-gray-400"
                    }`}
                  >
                    {role === option && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                  <span className="text-sm text-gray-700 font-medium select-none">{option}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Submit */}
          <Button
            type="submit"
            isDisabled={isLoading}
            className="w-full h-12 rounded-xl bg-gray-900 text-white font-medium text-sm hover:bg-black active:scale-[0.99] transition-all mt-2 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <Check className="h-4 w-4" />
            {isLoading ? "Creating account..." : "Sign up"}
          </Button>
        </Form>

        <p className="text-center text-sm text-gray-500">
          Already have an account?{" "}
          <a href="/auth/login" className="text-gray-900 font-medium hover:underline">
            Log in
          </a>
        </p>
      </div>
    </section>
  );
};

export default SignUpPage;