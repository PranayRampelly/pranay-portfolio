/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { PROJECTS } from "../data";
import ProjectCard from "./ProjectCard";
import MicroSlats from "./MicroSlats";

export default function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="relative py-32 bg-[#0C0C0C] overflow-x-clip select-none"
    >
      {/* Camouflaged Interactive MicroSlats Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-0"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <div className="w-full h-full opacity-55">
            <MicroSlats
              preset="swell"
              color="#4f46e5"
              glintColor="#c4b5fd"
              backgroundColor="transparent"
              slatWidth={9}
              slatHeight={24}
              gap={4}
              roundness={0.8}
              speed={0.45}
              glint={0.45}
              contrast={1.25}
              perspective={0.6}
              fog={0.68}
              interactive
              cursorStrength={0.75}
              cursorSize={48}
              swirl={0.2}
              trail={1.4}
              lean={0.12}
              intro
              introDuration={1.8}
            />
          </div>

          {/* Seamless top/bottom & outer edge camouflage into #0C0C0C */}
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#0C0C0C_0%,rgba(12,12,12,0.45)_12%,transparent_28%,transparent_72%,rgba(12,12,12,0.55)_88%,#0C0C0C_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_80%_at_55%_45%,transparent_35%,rgba(12,12,12,0.78)_100%)]" />
        </div>
      </div>

      {/* Glow backgrounds to illuminate card entries */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[70vw] h-[70vw] rounded-full bg-indigo-500/3 blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-12 left-10 w-[40vw] h-[40vw] rounded-full bg-violet-600/3 blur-[120px] pointer-events-none z-0" />

      <div className="max-w-[1240px] mx-auto px-6 md:px-12 relative z-10">

        {/* Section Header with feathered dark halo scrim for crisp text legibility */}
        <div className="relative mb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-10 -inset-y-8 -z-10 bg-[radial-gradient(ellipse_75%_85%_at_30%_52%,rgba(12,12,12,0.92)_0%,rgba(12,12,12,0.7)_52%,rgba(12,12,12,0)_100%)]"
          />

          {/* Subtle Section Tag */}
          <div className="flex items-center gap-3 font-mono text-xs tracking-[0.3em] text-indigo-400 mb-8 uppercase [text-shadow:0_2px_16px_rgba(12,12,12,0.95)]">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            <span>Section 03 // Portfolio Showcase</span>
          </div>

          {/* Section Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="font-black text-[clamp(44px,7vw,90px)] tracking-tighter text-[#D7E2EA] font-sans flex flex-wrap items-center gap-x-6 uppercase [text-shadow:0_4px_28px_rgba(12,12,12,0.95)]"
            id="projects-headline"
          >
            FEATURED PROJECTS
          </motion.h2>
          <p className="text-neutral-400 text-sm mt-4 font-light max-w-md [text-shadow:0_2px_14px_rgba(12,12,12,0.98)]">
            A handpicked curation of modern, responsive websites and high-performance digital products crafted for clients.
          </p>
        </div>

        {/* Stacking Project Cards Container */}
        <div className="flex flex-col gap-12" id="projects-stack-container">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}
