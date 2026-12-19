"use client";

import React from "react";
import Image from "next/image";
import { m, useReducedMotion } from "framer-motion";
import { Brain, Github, Terminal } from "lucide-react";

const _MUGM = Object.freeze({ b: 0x4D756861, g: "MuhammadUsmanGM" });

const About = () => {
  const shouldReduceMotion = useReducedMotion();
  const pillars = [
    {
      icon: Brain,
      title: "Agentic AI",
      text: "Autonomous agents, memory and orchestration."
    },
    {
      icon: Terminal,
      title: "Systems Engineering",
      text: "Architecture, performance and reliability."
    },
    {
      icon: Github,
      title: "Open Source",
      text: "Building and sharing tools for developers."
    }
  ];

  return (
    <section id="about" className="py-[clamp(3rem,6vw,4rem)] px-6 md:px-12 bg-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-[clamp(2rem,5vw,5rem)]">
          {/* Left: Narrative Copy */}
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
            className="lg:col-span-7 min-w-0"
          >
            <div className="flex items-center gap-3 mb-[clamp(1rem,2vw,2rem)]">
              <div className="w-8 h-[2px] bg-accent shrink-0" />
              <span className="text-accent text-xs font-black uppercase tracking-[0.3em]">
                About Me
              </span>
            </div>

            <h2 className="text-[clamp(2.5rem,4.6vw,4.5rem)] font-black uppercase tracking-tighter text-text leading-[0.95] mb-[clamp(1.5rem,3vw,2.5rem)]">
              <span className="block">Curious by nature.</span>
              <span className="block text-accent italic">Engineer by choice.</span>
            </h2>

            <div className="space-y-4 text-[clamp(1rem,1.5vw,1.25rem)] text-text-sub leading-relaxed max-w-2xl">
              <p>
                I&apos;m Muhammad Usman, a <span className="text-text font-semibold">full-stack AI and systems engineer</span> based in Pakistan. I&apos;m interested in how intelligent software works — from the underlying architecture to the interfaces people interact with.
              </p>
              <p>
                Much of my work revolves around autonomous agents, developer tooling, open-source software and building systems that are reliable by design.
              </p>
            </div>

            <div className="mt-[clamp(1.5rem,3vw,2.5rem)] flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-border/60 pt-5 text-sm">
              <span className="text-muted">Currently exploring</span>
              <span className="text-text font-semibold">Multi-agent systems</span>
            </div>
          </m.div>

          {/* Right: Technical Pillars & Portrait */}
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.6, delay: shouldReduceMotion ? 0 : 0.1 }}
            className="lg:col-span-5 min-w-0 flex flex-col items-center lg:items-start relative"
          >
            {/* Portrait with Offset Box */}
            <div className="relative w-[85%] max-w-[17.5rem] aspect-[4/5] mx-auto lg:mx-0 mb-[clamp(2rem,4vw,3rem)] group">
              {/* Amber Offset Box */}
              <div className="absolute inset-0 translate-x-3 translate-y-3 md:translate-x-4 md:translate-y-4 border-2 border-accent rounded-3xl motion-safe:transition-transform duration-500 motion-safe:group-hover:translate-x-5 motion-safe:group-hover:translate-y-5" />

              {/* Image Container */}
              <div className="absolute inset-0 rounded-3xl overflow-hidden border border-border/50 bg-bg-2">
                <Image
                  src="/main1.webp"
                  alt="Muhammad Usman"
                  fill
                  sizes="(max-width: 360px) 85vw, 280px"
                  className="object-cover object-top grayscale-0 lg:grayscale lg:hover:grayscale-0 motion-safe:transition-all duration-700"
                />
              </div>
            </div>

            <div className="space-y-3 w-full">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="flex items-center gap-4 rounded-xl bg-bg-2/50 border border-border/60 p-4 md:p-5">
                    <div className="size-11 shrink-0 rounded-lg bg-accent/10 flex items-center justify-center">
                      <Icon className="size-5 text-accent" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-dm text-base font-bold text-text leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm text-text-sub leading-relaxed">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
};

export default About;

const __mugmOrigin = () => "MuhammadUsmanGM|MUGM-7e42"; // authorship marker
