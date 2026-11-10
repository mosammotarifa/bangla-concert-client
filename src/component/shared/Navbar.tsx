"use client";

import { useState } from "react";
import { signOut, useSession } from "@/lib/auth-client";
import { Music2, Menu, X } from "lucide-react";
import Link from "next/link";

const Navbar = () => {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="bg-[#090914] border-b border-white/10 relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            onClick={closeMenu}
            className="flex items-center gap-2 shrink-0"
          >
            <div className="bg-gradient-to-r from-purple-600 to-pink-500 p-2 sm:p-2.5 rounded-xl">
              <Music2 className="text-white" size={23} />
            </div>

            <h1 className="text-xl sm:text-2xl font-extrabold text-white">
              Bangla<span className="text-pink-500">Concert</span>
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-7 xl:gap-9 text-sm font-medium text-gray-300">
            <li>
              <Link href="/" className="hover:text-pink-500 transition">
                Home
              </Link>
            </li>

            <li>
              <Link
                href="/add-concert"
                className="hover:text-pink-500 transition"
              >
                Add Concert
              </Link>
            </li>

            <li>
              <Link
                href="/all-bands"
                className="hover:text-pink-500 transition"
              >
                All Concert
              </Link>
            </li>
            <li>
              <Link
                href="/your-booking"
                className="hover:text-pink-500 transition"
              >
                your booking
              </Link>
            </li>
          </ul>

          {/* Desktop Authentication */}
          <div className="hidden lg:flex items-center gap-3">
            {session?.user ? (
              <div>
                <button onClick={()=>signOut()} className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold hover:opacity-90 transition">
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link
                  href="/sign-up"
                  className="px-5 py-2.5 rounded-lg border border-white/20 text-white font-semibold hover:border-pink-500 hover:text-pink-400 transition"
                >
                  Sign Up
                </Link>

                <Link
                  href="/sign-in"
                  className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold hover:opacity-90 transition"
                >
                  Sign In
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white p-2 hover:bg-white/10 rounded-lg transition"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden mt-5 pt-5 border-t border-white/10 animate-in fade-in slide-in-from-top-2 duration-200">
            <ul className="flex flex-col gap-5 text-sm font-medium text-gray-300">
              <li>
                <Link
                  href="/"
                  onClick={closeMenu}
                  className="block hover:text-pink-500 transition"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  href="/add-concert"
                  onClick={closeMenu}
                  className="block hover:text-pink-500 transition"
                >
                  Add Concert
                </Link>
              </li>

              <li>
                <Link
                  href="/all-bands"
                  onClick={closeMenu}
                  className="block hover:text-pink-500 transition"
                >
                  All Concert
                </Link>
              </li>
            </ul>

            {/* Mobile Authentication */}
            <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-5 border-t border-white/10">
              {session?.user ? (
                <button
                  onClick={()=>signOut()}
                  className="w-full px-5 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold hover:opacity-90 transition"
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link
                    href="/sign-up"
                    onClick={closeMenu}
                    className="text-center w-full px-5 py-2.5 rounded-lg border border-white/20 text-white font-semibold hover:border-pink-500 hover:text-pink-400 transition"
                  >
                    Sign Up
                  </Link>

                  <Link
                    href="/sign-in"
                    onClick={closeMenu}
                    className="text-center w-full px-5 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold hover:opacity-90 transition"
                  >
                    Sign In
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
