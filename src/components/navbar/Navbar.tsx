"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="text-xl lg:text-2xl font-extrabold tracking-tight"
        >
          <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
            Law
          </span>
          <span className="text-gray-900">Academy</span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-gray-600">
          <Link href="/" className="hover:text-violet-600 transition-colors">
            Home
          </Link>

          <Link href="/about" className="hover:text-violet-600 transition-colors">
            About
          </Link>

          <Link href="/courses" className="hover:text-violet-600 transition-colors">
            Courses
          </Link>

          <Link
            href="/success-stories"
            className="hover:text-violet-600 transition-colors"
          >
            Success Stories
          </Link>

          <Link href="/blog" className="hover:text-violet-600 transition-colors">
            Blog
          </Link>

          <Link
            href="/mocktest"
            className="hover:text-violet-600 transition-colors"
          >
            Free Mock Test
          </Link>
        </nav>

        {/* Right */}
        <div className="flex items-center gap-3">
          <Link
            href="/admission"
            className="hidden sm:inline-flex rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:shadow-lg hover:shadow-violet-500/20 transition"
          >
            Admission Now
          </Link>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden rounded-lg p-2 hover:bg-gray-100 transition"
          >
            {mobileMenuOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden border-t border-gray-100 bg-white transition-all duration-300 lg:hidden ${
          mobileMenuOpen
            ? "max-h-[500px] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-4 px-6 py-5 text-sm font-semibold text-gray-700">
          <Link href="/" onClick={() => setMobileMenuOpen(false)}>
            Home
          </Link>

          <Link href="/about" onClick={() => setMobileMenuOpen(false)}>
            About
          </Link>

          <Link href="/courses" onClick={() => setMobileMenuOpen(false)}>
            Courses
          </Link>

          <Link
            href="/success-stories"
            onClick={() => setMobileMenuOpen(false)}
          >
            Success Stories
          </Link>

          <Link href="/blog" onClick={() => setMobileMenuOpen(false)}>
            Blog
          </Link>

          <Link href="/mocktest" onClick={() => setMobileMenuOpen(false)}>
            Free Mock Test
          </Link>

          <Link
            href="/admission"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 py-2.5 text-center font-semibold text-white"
          >
            Admission Now
          </Link>
        </div>
      </div>
    </header>
  );
}