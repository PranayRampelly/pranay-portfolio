/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect, useCallback } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { ArrowUpRight, Zap, Globe, Star } from "lucide-react";
import Lanyard from "./Lanyard";

// ─── Typewriter hook ──────────────────────────────────────────────────────────
function useTypewriter(words: string[], speed = 90, pause = 1800) {
  const [displayed, setDisplayed] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx <= current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), speed);
    } else if (!deleting && charIdx > current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), speed / 2);
    } else {
      setDeleting(false);
      setWordIdx((w) => (w + 1) % words.length);
    }

    setDisplayed(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return displayed;
}

// ─── Marquee data ─────────────────────────────────────────────────────────────
const MARQUEE_ITEMS = [
  "React",
  "TypeScript",
  "Next.js",
  "Framer Motion",
  "Tailwind CSS",
  "SaaS Products",
  "Landing Pages",
  "Startup MVPs",
  "AI Integrations",
  "Vite",
  "Supabase",
  "Firebase",
];

// ─── Stat cards ───────────────────────────────────────────────────────────────
const STATS = [
  { value: "5+", label: "Projects Shipped", icon: Globe },
  { value: "100%", label: "Client Satisfaction", icon: Star },
  { value: "2026", label: "Available Now", icon: Zap },
];

const ROLES = [
  "Freelance Web Developer",
  "SaaS Frontend Engineer",
  "Landing Page Specialist",
  "UI/UX Craftsman",
  "Startup MVP Builder",
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  const role = useTypewriter(ROLES, 80, 2000);

  // Smooth mouse tracking
  const mouseX = useSpring(0, { stiffness: 80, damping: 20 });
  const mouseY = useSpring(0, { stiffness: 80, damping: 20 });

  // Parallax
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 700], [1, 0]);
  const heroY = useTransform(scrollY, [0, 700], [0, 120]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setMousePos({ x: e.clientX, y: e.clientY });
      mouseX.set(x);
      mouseY.set(y);
    },
    [mouseX, mouseY]
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener("mousemove", handleMouseMove);
    return () => el.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  const handleScrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleScrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen overflow-x-clip flex flex-col select-none"
    >
      {/* ── Radial spotlight that follows cursor ────────────── */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(99,102,241,0.10) 0%, transparent 70%)`,
        }}
      />

      {/* ── Noise grain overlay ─────────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none z-[2] opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "200px 200px",
        }}
      />

      {/* ── Fine dot grid ───────────────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* ── Ambient color blobs ─────────────────────────────── */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.12, 0.2, 0.12] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[-10%] w-[700px] h-[700px] rounded-full pointer-events-none z-0"
        style={{ background: "radial-gradient(circle, #5606ff 0%, transparent 70%)", filter: "blur(80px)" }}
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.08, 0.15, 0.08] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="absolute bottom-[-5%] right-[-5%] w-[600px] h-[600px] rounded-full pointer-events-none z-0"
        style={{ background: "radial-gradient(circle, #fe8989 0%, transparent 70%)", filter: "blur(100px)" }}
      />

      {/* ═══════════════════════════════════════════════════════
          MAIN CONTENT
      ════════════════════════════════════════════════════════ */}
      <motion.div
        style={{ opacity: heroOpacity, y: heroY }}
        className="relative z-10 flex flex-col flex-1"
      >
        {/* Full-hero 3D Lanyard overlay so dragging across the entire screen never clips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
          className="hidden lg:block absolute inset-0 z-20 pointer-events-none"
        >
          <Lanyard
            frontImage="/lanyard-portrait.jpg"
            backImage="/lanyard-portrait.jpg"
            imageFit="cover"
            cardColor="#ffffff"
            orientation="portrait"
            finish="glossy"
            cornerRadius={0.28}
            size={0.34}
            anchor={0.76}
            strapLength={0.34}
            strapColor="#111111"
            strapWidth={0.65}
            metal="silver"
            gravity={1}
            damping={0.5}
            elasticity={0.5}
            breeze={0.5}
            interactive
            intro
          />
        </motion.div>

        {/* ── Status bar ──────────────────────────────────────── */}
        <div className="w-full px-6 md:px-14 pt-24 pb-0 flex justify-between items-center relative z-20 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="flex items-center gap-2 text-[10px] font-mono tracking-widest text-neutral-500 uppercase"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Available for Projects — 2026
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="hidden sm:flex items-center gap-6 text-[10px] font-mono tracking-widest text-neutral-600 uppercase"
          >
            <span>Based in India</span>
            <span className="w-px h-3 bg-white/10" />
            <span>Open to Remote</span>
          </motion.div>
        </div>

        {/* ── Giant hero headline ─────────────────────────────── */}
        <div className="flex-1 flex flex-col justify-center px-6 md:px-14 pt-4 pb-2">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_480px] gap-8 lg:gap-4 items-center max-w-[1400px] w-full mx-auto overflow-visible">

            {/* Left: Typography block */}
            <div className="flex flex-col">
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.3 }}
                className="flex items-center gap-3 mb-4"
              >
                <div className="h-px w-12 bg-gradient-to-r from-indigo-500 to-transparent" />
                <span className="text-indigo-400 text-xs font-mono tracking-[0.3em] uppercase">
                  Premium Web Architecture
                </span>
              </motion.div>

              {/* NAME — massive staggered slide-up */}
              <div className="overflow-hidden mb-1">
                <motion.div
                  initial={{ y: "115%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
                >
                  <h1
                    id="hero-name-pranay"
                    className="font-black leading-[0.88] tracking-[-0.04em] text-[#D7E2EA]"
                    style={{ fontSize: "clamp(72px, 12vw, 160px)" }}
                  >
                    PRANAY
                  </h1>
                </motion.div>
              </div>

              {/* RAMPELLY with gradient stroke outline */}
              <div className="overflow-hidden mb-4">
                <motion.div
                  initial={{ y: "115%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
                >
                  <h1
                    id="hero-name-rampelly"
                    className="font-black leading-[0.88] tracking-[-0.04em] text-[#D7E2EA]"
                    style={{
                      fontSize: "clamp(72px, 12vw, 160px)",
                    }}
                  >
                    RAMPELLY
                  </h1>
                </motion.div>
              </div>

              {/* Role typewriter */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="flex items-center gap-3 mb-4"
              >
                <span className="text-lg md:text-xl font-light text-neutral-300 tracking-tight">
                  {role}
                  <span className="inline-block w-0.5 h-5 bg-indigo-400 ml-1 align-middle animate-pulse" />
                </span>
              </motion.div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.95 }}
                className="text-neutral-500 text-sm leading-relaxed max-w-lg font-light mb-6"
              >
                Engineering student crafting modern websites, startup experiences,
                SaaS dashboards, and high-converting digital products — one pixel at a time.
              </motion.p>

              {/* CTA group */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1.1 }}
                className="relative z-30 flex flex-wrap items-center gap-4"
                id="hero-cta-group"
              >
                {/* Primary CTA */}
                <button
                  onClick={handleScrollToProjects}
                  className="group relative overflow-hidden px-8 py-4 rounded-full text-xs font-bold tracking-widest uppercase text-white shadow-2xl shadow-indigo-600/30 transition-all hover:scale-105 active:scale-95"
                  id="hero-cta-projects"
                  style={{
                    background: "linear-gradient(135deg, #4f46e5, #7c3aed, #a21caf)",
                  }}
                >
                  {/* shine sweep */}
                  <span className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg]" />
                  <span className="relative flex items-center gap-2">
                    View Projects
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </button>

                {/* Secondary CTA */}
                <button
                  onClick={handleScrollToContact}
                  className="group relative px-8 py-4 rounded-full text-xs font-bold tracking-widest uppercase text-[#D7E2EA] border border-white/15 hover:border-white/40 hover:bg-white/5 transition-all hover:scale-105 active:scale-95"
                  id="hero-cta-contact"
                >
                  <span className="relative flex items-center gap-2">
                    Let's Talk
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  </span>
                </button>
              </motion.div>
            </div>

            {/* Right: Spacer + interaction cue for full-hero Lanyard */}
            <div className="hidden lg:flex relative h-[460px] xl:h-[500px] items-end justify-center pb-2 pointer-events-none">
              <div className="flex items-center gap-2 text-[10px] font-mono tracking-[0.22em] text-neutral-400/75 uppercase whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400/80 animate-pulse" />
                <span>Drag anywhere across screen &bull; Click to flip</span>
              </div>
            </div>
          </div>

          {/* ── Stats row ───────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.3 }}
            className="max-w-[1400px] w-full mx-auto mt-6 grid grid-cols-3 gap-4 md:gap-8 border-t border-white/5 pt-6"
          >
            {STATS.map((s, i) => (
              <div key={i} className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <s.icon className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span className="text-2xl md:text-3xl font-black text-[#D7E2EA] leading-none">{s.value}</span>
                </div>
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── Scrolling marquee strip ─────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="relative z-10 overflow-hidden border-t border-b border-white/5 py-3 mt-auto"
          style={{ background: "rgba(255,255,255,0.015)" }}
        >
          <div className="flex gap-0 whitespace-nowrap">
            {[0, 1].map((rep) => (
              <motion.div
                key={rep}
                animate={{ x: ["0%", "-100%"] }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="flex items-center gap-0 shrink-0"
              >
                {MARQUEE_ITEMS.map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-4 px-6 text-[11px] font-mono tracking-widest uppercase text-neutral-500"
                  >
                    {item}
                    <span className="w-1 h-1 rounded-full bg-indigo-500/60" />
                  </span>
                ))}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
