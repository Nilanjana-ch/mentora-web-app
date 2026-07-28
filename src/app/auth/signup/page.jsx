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
        role: role, 
      });

      if (error) {
        setStatus({ type: "error", message: error.message || "Something went wrong. Please try again." });
      } else {
        setStatus({ type: "success", message: "Account created. Welcome aboard!" });
        e.target.reset();
        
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
// google login handler
  const handleGoogleLogin =async () => {
      await authClient.signIn.social({
      provider: "google",
      callbackURL: '/',
      });
    }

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
              {["Student", "Alumni", "Teacher"].map((option) => (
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

        {/* Google Button */}
        <button onClick={handleGoogleLogin}
          type="button"
          disabled={isLoading}
          className="w-full h-12 rounded-xl bg-white border border-gray-200 text-black font-semibold text-sm hover:bg-gray-50 active:scale-[0.99] transition-all disabled:opacity-50 flex items-center justify-center gap-3"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Continue with Google
        </button>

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