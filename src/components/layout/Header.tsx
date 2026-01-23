"use client";

import { useState } from "react";
import Link from "next/link";
import { FaBars, FaTimes, FaPhone, FaEnvelope, FaSnowflake } from "react-icons/fa";
import { cn } from "@/lib/utils/cn";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Our Work" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      {/* Emergency banner */}
      <div className="bg-red-600 text-white py-2">
        <div className="container mx-auto px-4 flex justify-center items-center gap-4 text-sm font-semibold">
          <FaSnowflake className="animate-pulse" />
          <span>24/7 EMERGENCY SNOW REMOVAL - CALL NOW!</span>
          <a
            href="tel:+18045551234"
            className="bg-white text-red-600 px-3 py-1 rounded font-bold hover:bg-red-50 transition-colors"
          >
            (804) 555-1234
          </a>
        </div>
      </div>

      {/* Top bar with contact info */}
      <div className="bg-slate-800 text-white py-2">
        <div className="container mx-auto px-4 flex justify-end items-center gap-6 text-sm">
          <a
            href="tel:+18045551234"
            className="flex items-center gap-2 hover:text-sky-300 transition-colors"
          >
            <FaPhone className="text-xs" />
            <span>(804) 555-1234</span>
          </a>
          <a
            href="mailto:info@rvasnowremoval.com"
            className="flex items-center gap-2 hover:text-sky-300 transition-colors"
          >
            <FaEnvelope className="text-xs" />
            <span>info@rvasnowremoval.com</span>
          </a>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <FaSnowflake className="text-3xl text-sky-600" />
            <div className="text-2xl font-bold text-slate-800">
              RVA Snow Removal
              <span className="block text-sm font-normal text-sky-600">24/7 Emergency Services</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-700 hover:text-sky-600 font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/quote"
              className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors font-semibold shadow-md hover:shadow-lg emergency-pulse"
            >
              Get Emergency Quote
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-gray-700 hover:text-sky-600 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <FaTimes className="h-6 w-6" />
            ) : (
              <FaBars className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={cn(
            "lg:hidden overflow-hidden transition-all duration-300 ease-in-out",
            mobileMenuOpen ? "max-h-96 pb-4" : "max-h-0"
          )}
        >
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-700 hover:text-sky-600 font-medium transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/quote"
              className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors font-semibold text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get Emergency Quote
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
