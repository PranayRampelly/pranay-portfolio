/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Project } from "../types";

interface IronHavenCardProps {
  project: Project;
  index: number;
  onOpenDetails: () => void;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export default function IronHavenCard({
  project,
  index,
  onOpenDetails,
}: IronHavenCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isHovered) {
      video.play().catch((err) => {
        console.warn("Autoplay preview prevented:", err);
      });
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [isHovered]);

  const techStrip = ["React", "Framer Motion", "Tailwind CSS", "Routing"];

  return (
    <motion.article
      style={{ zIndex: index + 10 }}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
      className="sticky top-[100px] md:top-[120px] lg:top-[140px] w-full overflow-hidden rounded-[26px] border border-black/15 bg-[#f3f2ee] p-6 sm:p-8 lg:p-10 text-[#111111] shadow-[0_30px_100px_rgba(0,0,0,0.85)] mb-12 group"
      id={`project-card-${project.id}`}
    >
      {/* Main Asymmetric Two-Column Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.84fr_1.34fr] lg:gap-10 items-stretch">
        {/* LEFT CONTENT COLUMN */}
        <div className="relative z-20 flex flex-col justify-between py-1">
          <div>
            {/* Top Editorial Index */}
            <div className="mb-7 border-b border-black/35 pb-3.5">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#222222]">
                {project.number} / SELECTED PROJECT
              </span>
            </div>

            {/* Stacked Brutalist Title */}
            <h3 className="mb-5 font-sans text-[clamp(3.35rem,6.2vw,5.4rem)] font-black uppercase leading-[0.86] tracking-[-0.045em] text-[#111111]">
              <motion.span
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.08, ease: EASE_EDITORIAL }}
                className="block"
              >
                IRON
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.16, ease: EASE_EDITORIAL }}
                className="block"
              >
                HAVEN
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.24, ease: EASE_EDITORIAL }}
                className="block text-[#d91e18]"
              >
                GYM
              </motion.span>
            </h3>

            {/* Tagline */}
            <p className="mb-5 max-w-sm text-[17px] md:text-[19px] font-medium leading-[1.28] tracking-[-0.015em] text-[#1a1a1a]">
              {project.tagline}
            </p>

            {/* Hairline Divider */}
            <div className="mb-5 h-px w-full bg-black/25" />

            {/* Concise Editorial Description */}
            <p className="mb-7 max-w-md text-[13.5px] leading-[1.6] text-black/70 font-normal">
              {project.description}
            </p>

            {/* Boxed Technology Strip */}
            <div className="mb-8 grid grid-cols-2 sm:flex sm:flex-nowrap items-stretch border-y border-black/30">
              {techStrip.map((tech, idx) => (
                <span
                  key={tech}
                  className={`px-3 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#222222] whitespace-nowrap ${
                    idx !== 0 ? "sm:border-l sm:border-black/25" : ""
                  } ${idx % 2 === 1 ? "border-l border-black/25 sm:border-l" : ""} ${
                    idx >= 2 ? "border-t border-black/20 sm:border-t-0" : ""
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Editorial Action Links */}
          <div className="mt-auto flex flex-wrap items-center gap-6 pt-2">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="group/btn inline-flex items-center gap-2 border-b-2 border-[#d91e18] pb-1 text-xs font-extrabold uppercase tracking-[0.08em] text-[#111111] transition-colors duration-300 hover:text-[#d91e18]"
              id={`project-live-btn-${project.id}`}
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
            </a>

            <span className="h-6 w-px bg-black/25" aria-hidden="true" />

            <button
              type="button"
              onClick={onOpenDetails}
              className="group/details inline-flex items-center gap-2 border-b border-black/80 pb-1 text-xs font-extrabold uppercase tracking-[0.08em] text-[#111111] transition-colors duration-300 hover:border-[#d91e18] hover:text-[#d91e18] cursor-pointer"
              id={`project-details-btn-${project.id}`}
            >
              <span>View Details</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/details:-translate-y-0.5 group-hover/details:translate-x-0.5" />
            </button>
          </div>
        </div>

        {/* RIGHT MEDIA COLUMN */}
        <div className="relative flex flex-col">
          {/* Top-Left Red L-Shape Architectural Block (reaches outer top edge of card) */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.15, ease: EASE_EDITORIAL }}
            style={{ transformOrigin: "top" }}
            className="pointer-events-none absolute -top-6 sm:-top-8 lg:-top-10 -left-4 sm:-left-6 lg:-left-7 h-[195px] sm:h-[215px] w-[140px] sm:w-[165px] bg-[#d91e18] z-0 transition-transform duration-500 group-hover:translate-x-0.5"
          />

          {/* Bottom-Right Red L-Shape Architectural Block (reaches outer bottom-right corner of card) */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.25, ease: EASE_EDITORIAL }}
            style={{ transformOrigin: "bottom" }}
            className="pointer-events-none absolute -bottom-6 sm:-bottom-8 lg:-bottom-10 -right-6 sm:-right-8 lg:-right-10 h-[125px] sm:h-[145px] w-[145px] sm:w-[170px] bg-[#d91e18] z-0 transition-transform duration-500 group-hover:-translate-x-0.5"
          />

          {/* Top-Right Category Label (sits on cream header above image) */}
          <div className="relative z-10 mb-3.5 flex items-center justify-end gap-2.5 pt-1">
            <span className="h-2.5 w-2.5 bg-[#d91e18] shrink-0" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#1a1a1a]">
              Fitness &bull; Digital Experience
            </span>
          </div>

          {/* Rounded Media Frame */}
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group/media relative z-10 flex-grow min-h-[340px] sm:min-h-[420px] lg:min-h-[480px] rounded-2xl overflow-hidden bg-black cursor-pointer shadow-[0_18px_45px_rgba(0,0,0,0.18)]"
          >
            {/* Resting State: High-Contrast Monochrome-Tinted Gym Photography */}
            <motion.div
              animate={{
                opacity: isHovered ? 0 : 1,
                scale: isHovered ? 0.98 : 1,
              }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
              className="absolute inset-0 z-10 h-full w-full"
            >
              <img
                src={project.primaryImage}
                alt={`${project.title} interior`}
                className="h-full w-full object-cover grayscale-[40%] contrast-[1.06] transition-transform duration-700 group-hover/media:scale-[1.04]"
                referrerPolicy="no-referrer"
              />
              {/* Subtle vignette for watermark & arrow contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
            </motion.div>

            {/* Hover State: Live Site Video Preview */}
            <div className="absolute inset-0 z-0 h-full w-full bg-[#0C0C0C] flex flex-col p-3">
              <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2 text-[10px] text-neutral-400 font-mono">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-red-500/80" />
                  <span className="w-2 h-2 rounded-full bg-yellow-500/80" />
                  <span className="w-2 h-2 rounded-full bg-green-500/80" />
                </div>
                <div className="px-3 py-0.5 bg-white/5 truncate max-w-[240px] text-neutral-300">
                  iron-haven-gym.run.app
                </div>
                <span className="text-[#d91e18] font-bold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#d91e18] animate-ping" />
                  LIVE
                </span>
              </div>
              <div className="relative flex-grow rounded-xl overflow-hidden bg-black border border-white/10">
                <video
                  ref={videoRef}
                  className="h-full w-full object-cover"
                  loop
                  muted
                  playsInline
                  preload="auto"
                  src="/gym-video.mp4"
                />
              </div>
            </div>

            {/* Hollow Outlined "01" Watermark (upper right inside frame) */}
            <motion.span
              animate={{
                opacity: isHovered ? 0.25 : 1,
                x: isHovered ? 4 : 0,
              }}
              transition={{ duration: 0.35 }}
              aria-hidden="true"
              className="pointer-events-none absolute right-4 sm:right-6 top-6 sm:top-8 z-20 select-none font-sans text-[clamp(4.25rem,7vw,6.5rem)] font-black leading-none tracking-[-0.05em] text-transparent"
              style={{ WebkitTextStroke: "1.5px rgba(255, 255, 255, 0.92)" }}
            >
              {project.number}
            </motion.span>

            {/* Bottom-Right White Arrow */}
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${project.title} live demo`}
              className="absolute bottom-5 right-6 z-20 text-white transition-transform duration-300 group-hover/media:-translate-y-1.5 group-hover/media:translate-x-1.5"
            >
              <ArrowUpRight className="h-7 w-7 stroke-[1.75]" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
