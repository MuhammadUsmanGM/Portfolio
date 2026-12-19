"use client";

import React from "react";
import { m, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Briefcase, GraduationCap, Award } from "lucide-react";

const _MUGM = Object.freeze({ b: 0x4D756861, g: "MuhammadUsmanGM" });

const certificationGroups = [
  {
    issuer: "Panaversity",
    profile: "https://panaversity.org/p/muhammadusman5965etc-atvd",
    certifications: [
      { name: "Agent Factory Fundamentals" },
      { name: "MCP Level 2: Agentic AI Infrastructure" },
      { name: "Prompt and Context Engineering" },
    ],
  },
  {
    issuer: "Anthropic",
    certifications: [
      { name: "Introduction to Agent Skills", link: "https://verify.skilljar.com/c/97ygfb8wy93b" },
      { name: "Claude Code in Action", link: "https://verify.skilljar.com/c/yj28ranpm99q" },
      { name: "Model Context Protocol: Advanced Topics", link: "https://verify.skilljar.com/c/dokpqm5h6tvd" },
    ],
  },
];

const cardClass = "min-w-0 rounded-[clamp(1.25rem,2.5vw,2rem)] border border-border/70 bg-bg-2/50 p-[clamp(1.25rem,3vw,2rem)] shadow-sm";
const roleClass = "font-dm text-[clamp(1.25rem,2vw,1.625rem)] font-black tracking-tight text-text leading-tight";

const Background = () => {
  const shouldReduceMotion = useReducedMotion();
  const reveal = {
    initial: shouldReduceMotion ? false as const : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: shouldReduceMotion ? 0 : 0.5 },
  };

  return (
    <section id="background" className="py-[clamp(3rem,6vw,4rem)] px-6 md:px-12 bg-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-[clamp(2rem,5vw,4rem)]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-accent" />
            <span className="text-accent text-xs font-black uppercase tracking-[0.3em]">Background</span>
          </div>
          <h2 className="text-[clamp(2.25rem,6vw,4.5rem)] font-black uppercase tracking-tighter text-text leading-[0.95]">
            Experience &amp; <br />
            <span className="text-accent italic">Credentials.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[clamp(1rem,3vw,2rem)] items-start">
          {/* Left Column: Experience & Education */}
          <div className="space-y-[clamp(1rem,3vw,2rem)] min-w-0">
            {/* Experience Card */}
            <m.div {...reveal} className={cardClass}>
              <div className="flex items-center gap-3 mb-6">
                <div className="size-11 shrink-0 rounded-xl border border-accent/20 bg-accent/10 flex items-center justify-center">
                  <Briefcase className="size-5 text-accent" aria-hidden="true" />
                </div>
                <h3 className="font-dm font-black text-xl tracking-tight text-text">Experience</h3>
              </div>

              <div>
                  <h4 className={roleClass}>Full-Stack AI Engineer</h4>
                  <p className="text-sm font-semibold text-accent mt-1">Self-Employed</p>
                  <p className="text-xs text-muted mt-2 leading-relaxed">Feb 2026 – Present · Lahore, Pakistan (remote)</p>
                  <p className="text-sm text-text-sub leading-relaxed mt-4">
                    I help startups and founders ship AI features end to end: production AI agents and automation pipelines, RAG chatbots and document Q&amp;A with Qdrant, and the FastAPI/Node.js backends and Next.js frontends around them.
                  </p>
                  <p className="mt-3 text-sm text-text-sub leading-relaxed">
                    <span className="font-semibold text-text">Stack:</span> Python, TypeScript, FastAPI, Next.js, React, LangChain, Qdrant, PostgreSQL.
                  </p>
              </div>
            </m.div>

            {/* Education Card */}
            <m.div {...reveal} className={cardClass}>
              <div className="flex items-center gap-3 mb-6">
                <div className="size-11 shrink-0 rounded-xl border border-accent/20 bg-accent/10 flex items-center justify-center">
                  <GraduationCap className="size-5 text-accent" aria-hidden="true" />
                </div>
                <h3 className="font-dm font-black text-xl tracking-tight text-text">Education &amp; Training</h3>
              </div>
              <div className="space-y-5">
                {/* VU Entry */}
                <div className="flex items-start gap-3">
                  <div className="size-11 rounded-lg bg-bg border border-border/60 flex items-center justify-center shrink-0 font-black text-accent">VU</div>
                  <div className="min-w-0">
                    <h4 className="font-dm text-lg font-bold text-text leading-tight">BS Software Engineering</h4>
                    <p className="text-sm text-text-sub mt-1">Virtual University of Pakistan</p>
                    <p className="text-xs text-muted mt-2">Expected 2028</p>
                  </div>
                </div>

                {/* PIAIC Entry */}
                <div className="flex items-start gap-3 pt-5 border-t border-border/60">
                  <div className="size-11 rounded-lg bg-bg border border-border/60 flex items-center justify-center shrink-0 font-black text-xs text-accent">PIAIC</div>
                  <div className="min-w-0">
                    <h4 className="font-dm text-lg font-bold text-text leading-tight">Certified Agentic AI Engineer</h4>
                    <p className="text-sm text-text-sub mt-1">Presidential Initiative for AI &amp; Computing</p>
                    <p className="text-xs text-muted mt-2">In progress</p>
                  </div>
                </div>
              </div>
            </m.div>
          </div>

          {/* Right Column: Certifications */}
          <m.div {...reveal} className={cardClass}>
            <div className="flex items-center gap-3 mb-6">
              <div className="size-11 shrink-0 rounded-xl border border-accent/20 bg-accent/10 flex items-center justify-center">
                <Award className="size-5 text-accent" aria-hidden="true" />
              </div>
              <h3 className="font-dm font-black text-xl tracking-tight text-text">Certifications</h3>
            </div>

            <div className="space-y-6">
              {certificationGroups.map((group) => (
                <div key={group.issuer}>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <h4 className="font-dm text-base font-bold text-text">{group.issuer}</h4>
                    {group.profile && (
                      <a href={group.profile} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-text-sub hover:text-accent focus-visible:outline-2 focus-visible:outline-accent rounded-sm">
                        Profile <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  <ul className="divide-y divide-border/60 border-y border-border/60">
                    {group.certifications.map((cert) => (
                      <li key={cert.name}>
                        {"link" in cert && cert.link ? (
                          <a href={cert.link} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-3 py-4 text-sm font-semibold text-text-sub hover:text-accent transition-colors focus-visible:outline-2 focus-visible:outline-accent rounded-sm" aria-label={`View certificate: ${cert.name}`}>
                            <span>{cert.name}</span>
                            <ArrowUpRight className="size-4 shrink-0 text-muted group-hover:text-accent" aria-hidden="true" />
                          </a>
                        ) : (
                          <div className="py-4 text-sm font-semibold text-text-sub">{cert.name}</div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
};

export default Background;

const __mugmOrigin = () => "MuhammadUsmanGM|MUGM-7e42"; // authorship marker
