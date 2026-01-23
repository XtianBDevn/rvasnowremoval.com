"use client";

import Link from "next/link";
import { FaArrowRight, FaPhone, FaSnowflake, FaClock, FaTruck } from "react-icons/fa";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

// Generate snowflakes for animation
const generateSnowflakes = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    animationDuration: `${Math.random() * 10 + 10}s`,
    animationDelay: `${Math.random() * 10}s`,
    size: Math.random() * 10 + 5,
    opacity: Math.random() * 0.6 + 0.2,
  }));
};

export default function Hero() {
  const [snowflakes, setSnowflakes] = useState<ReturnType<typeof generateSnowflakes>>([]);

  useEffect(() => {
    setSnowflakes(generateSnowflakes(50));
  }, []);

  return (
    <section className="relative min-h-[700px] flex items-center overflow-hidden">
      {/* Parallax background layers */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-slate-900 via-sky-900 to-slate-900"
        style={{ transform: "translateZ(-2px) scale(3)" }}
      />

      {/* Winter texture overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 0L50 100M0 50L100 50M25 25L75 75M75 25L25 75' stroke='%23ffffff' stroke-width='0.5' fill='none'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Animated snowflakes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {snowflakes.map((flake) => (
          <div
            key={flake.id}
            className="absolute text-white snowflake"
            style={{
              left: flake.left,
              top: "-20px",
              animationDuration: flake.animationDuration,
              animationDelay: flake.animationDelay,
              opacity: flake.opacity,
              fontSize: `${flake.size}px`,
            }}
          >
            <FaSnowflake />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl">
          {/* Emergency badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center bg-red-600/90 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-6 emergency-pulse"
          >
            <FaClock className="mr-2" />
            <span className="text-sm font-semibold">
              24/7 Emergency Response Available
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
          >
            Richmond&apos;s Premier
            <span className="block text-sky-300">Snow & Ice Removal</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl md:text-2xl text-slate-200 mb-8 max-w-2xl leading-relaxed"
          >
            Fast, reliable emergency snow plowing, de-icing, and winter storm response
            for residential and commercial properties across the Greater Richmond area.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <Link
              href="/quote"
              className="inline-flex items-center justify-center bg-red-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-700 transition-all shadow-xl hover:shadow-2xl hover:scale-105 group emergency-pulse"
            >
              Get Emergency Quote
              <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="tel:+18045551234"
              className="inline-flex items-center justify-center bg-white text-slate-800 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-sky-50 transition-all border-2 border-white hover:border-sky-200"
            >
              <FaPhone className="mr-2" />
              (804) 555-1234
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl"
          >
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                24/7
              </div>
              <div className="text-sky-200 text-sm">Emergency Response</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                15+
              </div>
              <div className="text-sky-200 text-sm">Years Experience</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                500+
              </div>
              <div className="text-sky-200 text-sm">Properties Served</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                <FaTruck className="inline" />
              </div>
              <div className="text-sky-200 text-sm">Fleet Ready</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative wave at bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          <path
            d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
