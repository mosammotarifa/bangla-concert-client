"use client";
import { signIn } from "@/lib/auth-client";
import { EyeSlash, LogoGithub } from "@gravity-ui/icons";
import { ArrowRightToLine, EyeIcon, Lock, Mail, Music2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const SignInPage = () => {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const userData ={
      email:String(formData.get("email")),
      password:String(formData.get('password'))

    }
    const { data, error } = await signIn.email({
      email: userData.email,
      password: userData.password,
      callbackURL: "/",
    });
    console.log("sign in",data,error)
  };
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-[#090914] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Heading */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-500 mb-4">
            <Music2 size={30} className="text-white" />
          </div>

          <h1 className="text-3xl font-extrabold text-white">
            Join <span className="text-pink-500">BanglaConcert</span>
          </h1>

          <p className="text-gray-400 text-sm mt-2">
            Sign in and experience the music.
          </p>
        </div>

        {/* Sign Up Form */}
        <div className="bg-[#12121f] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                  size={18}
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  className="w-full bg-[#090914] border border-white/10 rounded-lg py-3 pl-11 pr-4 text-white text-sm outline-none focus:border-purple-500 transition"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">
                Password
              </label>

              <div className="relative">
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                  size={18}
                />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  name="password"
                  className="w-full bg-[#090914] border border-white/10 rounded-lg py-3 pl-11 pr-12 text-white text-sm outline-none focus:border-purple-500 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-pink-400"
                >
                  {showPassword ? (
                    <EyeSlash className="w-5 h-5" />
                  ) : (
                    <EyeIcon className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold py-3 rounded-lg hover:opacity-90 transition shadow-lg shadow-purple-500/20"
            >
              Sign In
              <ArrowRightToLine size={18} />
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="h-px flex-1 bg-white/10"></div>
            <span className="text-xs text-gray-500">OR SIGN IN WITH</span>
            <div className="h-px flex-1 bg-white/10"></div>
          </div>

          {/* Social Sign Up */}
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 py-3 rounded-lg border border-white/10 text-white text-sm font-medium hover:bg-white/5 transition">
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                className="w-5 h-5"
              />
              Google
            </button>

            <button className="flex items-center justify-center gap-2 py-3 rounded-lg border border-white/10 text-white text-sm font-medium hover:bg-white/5 transition">
              <LogoGithub width={19} height={19} />
              GitHub
            </button>
          </div>

          {/* Sign In Link */}
          <p className="text-center text-sm text-gray-400 mt-7">
            haven&apos;t an account?
            <Link
              href="/sign-up"
              className="text-pink-400 font-semibold hover:text-pink-300 transition"
            >
              Sign Up
            </Link>
          </p>
        </div>

        <p className="text-center text-xs text-gray-600 mt-6">
          © 2026 BanglaConcert. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default SignInPage;
