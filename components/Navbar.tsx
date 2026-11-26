"use client";

import React, { useState } from "react";
import Link from "next/link";

const NAV_ITEMS = [
  { label: "Home", href: "/", active: true },
  { label: "Live Map", href: "/map", active: false },
  { label: "Report", href: "/report", active: false },
  { label: "Services", href: "/services", active: false },
  { label: "Community", href: "/community", active: false },
  { label: "Transparency", href: "/transparency", active: false },
];

export default function Navbar() {
  const [lang, setLang] = useState<"EN" | "AR">("EN");
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="w-full">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#144A33] bg-[#FAF6EE]">
            {/* Cedar / arch mark */}
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M12 4L6.5 11.5H10L5.5 17.5H18.5L14 11.5H17.5L12 4Z"
                fill="#144A33"
              />
              <rect x="11" y="17.5" width="2" height="3" fill="#C4522E" />
            </svg>
          </span>
          <span className="font-display text-2xl font-bold tracking-tight text-[#144A33]">
            Baladi
          </span>
          <span className="font-arabic text-xl font-bold text-[#144A33]">
            بلدي
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#2E3B35]"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`relative py-1 transition-colors hover:text-[#144A33] ${
                item.active
                  ? "font-semibold text-[#144A33] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-[#C4522E]"
                  : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Language Switcher Pill */}
          <div className="flex items-center rounded-full border border-[#DFD5C2] bg-[#F3ECE0] p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setLang("EN")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                lang === "EN"
                  ? "bg-[#144A33] text-white"
                  : "text-[#2E3B35] hover:text-[#144A33]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("AR")}
              className={`font-arabic rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                lang === "AR"
                  ? "bg-[#144A33] text-white"
                  : "text-[#2E3B35] hover:text-[#144A33]"
              }`}
            >
              عربي
            </button>
          </div>

          {/* Notification Dot + Count */}
          <Link
            href="/notifications"
            aria-label="3 updates"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#C4522E] hover:opacity-80"
          >
            <span className="h-2 w-2 rounded-full bg-[#C4522E]" />
            <span>3</span>
          </Link>

          {/* Sign in */}
          <Link
            href="/login"
            className="hidden sm:inline-block text-sm font-medium text-[#182620] hover:text-[#144A33]"
          >
            Sign in
          </Link>

          {/* Sign up */}
          <Link
            href="/signup"
            className="rounded-full bg-[#144A33] px-4 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#0F3A28]"
          >
            Sign up
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-[#DFD5C2] bg-[#F3ECE0] p-2 text-[#144A33]"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-y border-[#E6DEC8] bg-[#F7F2E7] px-4 py-4 lg:hidden">
          <nav className="flex flex-col space-y-3 text-sm font-medium text-[#2E3B35]">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-md px-2 py-1 ${
                  item.active
                    ? "bg-[#144A33]/10 font-semibold text-[#144A33]"
                    : "hover:bg-[#EFE7D6]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="flex items-center justify-between border-t border-[#E6DEC8] pt-3 sm:hidden">
              <Link href="/notifications" className="flex items-center gap-1.5 text-xs font-semibold text-[#C4522E]">
                <span className="h-2 w-2 rounded-full bg-[#C4522E]" />
                <span>3 new updates</span>
              </Link>
              <Link href="/login" className="text-sm font-medium text-[#182620]">
                Sign in
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}