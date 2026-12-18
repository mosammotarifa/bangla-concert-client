"use client";
import { signUp } from "@/lib/auth-client";
import { EyeSlash, LogoGithub } from "@gravity-ui/icons";

import {
  ArrowRightToLine,
  EyeIcon,
  ImagePlus,
  Lock,
  Mail,
  Music2,
  User,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const SignUpPage = () => {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const userData = {
      name: String(formData.get("name")),
      email: String(formData.get("email")),
      password: String(formData.get("password")),
      confirmpassword: String(formData.get("confirmpassword")),
      image: String(formData.get("image")),
    };
    if (userData.password !== userData.confirmpassword) {
      alert("password do not match");
      return;
    }
    const { data, error } = await signUp.email({
      name: userData.name,
      email: userData.email,
      password: userData.password,
      image: userData.image,
    });
    console.log("data ", data, error);
  };
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  return (
    <div className="min-h-screen bg-[#090914] flex items-center justify-center px-3 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="w-full max-w-md mx-auto">
        {/* Heading */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-500 mb-4">
            <Music2 size={28} className="text-white sm:w-[30px] sm:h-[30px]" />
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Join <span className="text-pink-500">BanglaConcert</span>
          </h1>

          <p className="text-gray-400 text-xs sm:text-sm mt-2">
            Create your account and experience the music.
          </p>
        </div>

        {/* Sign Up Form */}
        <div className="bg-[#12121f] border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            {/* Name */}
            <div>
              <label className="text-xs sm:text-sm font-medium text-gray-300 mb-2 block">
                Full Name
              </label>

              <div className="relative">
                <User
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-500"
                  size={18}
                />

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  className="w-full bg-[#090914] border border-white/10 rounded-lg py-3 pl-10 sm:pl-11 pr-3 sm:pr-4 text-white text-sm outline-none focus:border-purple-500 transition"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-xs sm:text-sm font-medium text-gray-300 mb-2 block">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-500"
                  size={18}
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  className="w-full bg-[#090914] border border-white/10 rounded-lg py-3 pl-10 sm:pl-11 pr-3 sm:pr-4 text-white text-sm outline-none focus:border-purple-500 transition"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-xs sm:text-sm font-medium text-gray-300 mb-2 block">
                Password
              </label>

              <div className="relative">
                <Lock
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-500"
                  size={18}
                />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  name="password"
                  className="w-full bg-[#090914] border border-white/10 rounded-lg py-3 pl-10 sm:pl-11 pr-11 text-white text-sm outline-none focus:border-purple-500 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-pink-400"
                >
                  {showPassword ? (
                    <EyeSlash className="w-5 h-5" />
                  ) : (
                    <EyeIcon className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="text-xs sm:text-sm font-medium text-gray-300 mb-2 block">
                Confirm Password
              </label>

              <div className="relative">
                <Lock
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-500"
                  size={18}
                />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  name="confirmpassword"
                  className="w-full bg-[#090914] border border-white/10 rounded-lg py-3 pl-10 sm:pl-11 pr-11 text-white text-sm outline-none focus:border-purple-500 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-pink-400"
                >
                  {showConfirmPassword ? (
                    <EyeSlash className="w-5 h-5" />
                  ) : (
                    <EyeIcon className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Profile Image */}
            <div>
              <label className="text-xs sm:text-sm font-medium text-gray-300 mb-2 block">
                Profile Image
              </label>

              <label className="flex items-center gap-3 w-full bg-[#090914] border border-dashed border-white/20 rounded-lg p-3 text-gray-400 text-xs sm:text-sm cursor-pointer hover:border-purple-500 transition">
                <ImagePlus size={20} className="text-purple-400 shrink-0" />

                <span className="shrink-0">Profile image URL</span>

                <input
                  type="url"
                  name="image"
                  placeholder="https://example.com/image.jpg"
                  className="min-w-0 flex-1 bg-transparent text-white text-xs sm:text-sm outline-none"
                />
              </label>
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white text-sm sm:text-base font-bold py-3 rounded-lg hover:opacity-90 active:scale-[0.98] transition shadow-lg shadow-purple-500/20"
            >
              Create Account
              <ArrowRightToLine size={18} />
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 sm:gap-4 my-5 sm:my-6">
            <div className="h-px flex-1 bg-white/10"></div>
            <span className="text-[10px] sm:text-xs text-gray-500 whitespace-nowrap">
              OR SIGN UP WITH
            </span>
            <div className="h-px flex-1 bg-white/10"></div>
          </div>

          {/* Social Sign Up */}
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            <button
              type="button"
              className="flex items-center justify-center gap-2 py-3 px-2 rounded-lg border border-white/10 text-white text-xs sm:text-sm font-medium hover:bg-white/5 transition"
            >
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                className="w-5 h-5 shrink-0"
              />
              Google
            </button>

            <button
              type="button"
              className="flex items-center justify-center gap-2 py-3 px-2 rounded-lg border border-white/10 text-white text-xs sm:text-sm font-medium hover:bg-white/5 transition"
            >
              <LogoGithub width={19} height={19} />
              GitHub
            </button>
          </div>

          {/* Sign In Link */}
          <p className="text-center text-xs sm:text-sm text-gray-400 mt-6 sm:mt-7">
            Already have an account?{" "}
            <Link
              href="/sign-in"
              className="text-pink-400 font-semibold hover:text-pink-300 transition ml-1"
            >
              Sign In
            </Link>
          </p>
        </div>

        {/* Footer */}
        <p className="text-center text-[10px] sm:text-xs text-gray-600 mt-5 sm:mt-6">
          © 2026 BanglaConcert. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default SignUpPage;
