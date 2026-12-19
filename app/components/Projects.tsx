"use client";

import React from "react";
import { m, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github, Package } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import ProjectBanner from "./ProjectBanner";

const _MUGM = Object.freeze({ b: 0x4D756861, g: "MuhammadUsmanGM" });

type BannerVariant = "neural" | "crystal" | "matrix" | "wave";

interface Project {
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  proof?: { value: string; label: string }[];
  proofDate?: string;
  github?: string;
  npm?: string;
  website?: string;
  caseStudy?: string;
  banner: BannerVariant;
  customVisual?: string;
}

const projects: Project[] = [
  {
    title: "Autonoma",
    subtitle: "Personal AI Agent",
    description: "A personal AI agent that connects across Telegram, WhatsApp, Discord and Gmail, with persistent memory and a live dashboard.",
    tech: ["Python", "FastAPI", "React", "SQLite FTS5", "WebSockets"],
    proof: [{ value: "2,400+", label: "npm downloads" }],
    github: "https://github.com/MuhammadUsmanGM/autonoma",
    npm: "https://www.npmjs.com/package/autonoma-ai",
    caseStudy: "/projects/autonoma",
    banner: "neural",
  },
  {
    title: "CodeLens",
    subtitle: "Codebase RAG",
    description: "Retrieval-augmented generation for codebases, using AST-aware chunking to preserve code structure and Qdrant vector search to retrieve relevant context.",
    tech: ["RAG", "AST-aware chunking", "Qdrant"],
    proof: [{ value: "577", label: "npm downloads" }],
    proofDate: "2026-12-19",
    github: "https://github.com/MuhammadUsmanGM/CodeLens",
    banner: "matrix",
  },
  {
    title: "code-stick",
    subtitle: "Portable Offline AI",
    description: "An offline AI coding agent that runs from a USB drive, with local models and support for six platform targets.",
    tech: ["TypeScript", "Node.js", "Ollama", "OpenCode"],
    proof: [
      { value: "1,900+", label: "npm downloads" },
      { value: "66", label: "GitHub stars" },
    ],
    github: "https://github.com/MuhammadUsmanGM/code-stick",
    npm: "https://www.npmjs.com/package/code-stick",
    caseStudy: "/projects/code-stick",
    banner: "wave",
  },
  {
    title: "PayMyBread",
    subtitle: "Creator Support Platform · Client Project",
    description: "A platform where fans support creators monthly, without paywalls, tiers or gated content. It integrates Stripe payments, Discord role management through a bot, and media storage using Cloudflare and AWS S3.",
    tech: ["Next.js", "Express.js", "PostgreSQL", "Stripe", "Discord Bot", "Cloudflare", "AWS S3"],
    website: "https://paymybread.com",
    banner: "crystal",
    customVisual: "/projects/paymybread.webp",
  },
];

const linkClass = "inline-flex min-h-10 items-center gap-2 text-xs font-bold text-text-sub hover:text-accent transition-colors focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 rounded-sm";

const Projects = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="work" className="py-[clamp(3rem,6vw,4rem)] px-6 md:px-12 bg-bg relative overflow-hidden">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-[clamp(2rem,5vw,4rem)]">
        <h2 className="text-[clamp(3rem,6vw,4.5rem)] font-black uppercase tracking-tighter text-text leading-[0.95]">
          Selected <br />
          <span className="text-accent italic">Work</span>.
        </h2>
      </div>

      <div className="max-w-7xl mx-auto">
        {projects.map((project) => (
          <m.article
            key={project.title}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
            className="group grid grid-cols-1 lg:grid-cols-12 items-center gap-[clamp(1.5rem,4vw,3rem)] border-b border-border/60 py-[clamp(2rem,5vw,4rem)] first:pt-0"
          >
            {/* Project Info */}
            <div className="lg:col-span-5 min-w-0">
              <h3 className="text-[clamp(2rem,4vw,3rem)] font-black tracking-tighter text-text leading-none mb-3">
                {project.title}
              </h3>
              <p className="text-accent text-[0.75rem] font-bold uppercase tracking-widest mb-4 leading-relaxed">
                {project.subtitle}
              </p>
              <p className="text-text-sub text-base md:text-lg leading-relaxed mb-4">
                {project.description}
              </p>
              <p className="text-sm text-muted leading-relaxed mb-5">
                {project.tech.join(" · ")}
              </p>

              {project.proof && (
                <div className="mb-4">
                  <dl className="flex flex-wrap gap-x-8 gap-y-3">
                    {project.proof.map(({ value, label }) => (
                      <div key={label} className="flex flex-col gap-1">
                        <dt className="text-xs text-muted order-2">{label}</dt>
                        <dd className="text-[clamp(1.5rem,2.5vw,2rem)] font-black tracking-tight tabular-nums text-text leading-none">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  {project.proofDate && (
                    <p className="mt-2 text-xs text-muted">
                      Verified <time dateTime={project.proofDate}>Dec 19, 2026</time>
                    </p>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    <Github className="size-4" aria-hidden="true" /> GitHub
                  </a>
                )}
                {project.npm && (
                  <a href={project.npm} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    <Package className="size-4" aria-hidden="true" /> npm
                  </a>
                )}
                {project.website && (
                  <a href={project.website} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    paymybread.com <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                )}
                {project.caseStudy && (
                  <Link href={project.caseStudy} className={linkClass}>
                    Case Study <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>

            {/* Project Visual */}
            <div className="lg:col-span-7 min-w-0">
              <div className="relative aspect-video rounded-[clamp(1rem,2vw,1.5rem)] overflow-hidden border border-border/60 bg-bg-2 shadow-sm">
                {project.customVisual ? (
                  <Image
                    src={project.customVisual}
                    alt={`${project.title} platform preview`}
                    fill
                    sizes="(min-width: 1024px) 55vw, 90vw"
                    className="object-cover"
                  />
                ) : (
                  <ProjectBanner title={project.title} subtitle={project.subtitle} variant={project.banner} minimal />
                )}
              </div>
            </div>
          </m.article>
        ))}
      </div>

      {/* Final Chapter: Depth & Verification — direct links to the wider project archive */}
      <div className="max-w-7xl mx-auto pt-6 flex flex-wrap items-center gap-x-8 gap-y-2">
        {/* Split Card 1: GitHub / Source */}
        <a href="https://github.com/MuhammadUsmanGM" target="_blank" rel="noopener noreferrer" className={linkClass}>
          <Github className="size-4" aria-hidden="true" /> GitHub profile <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
        {/* Split Card 2: Archive / Vault */}
        <a href="https://labs.buildwithusman.me/" target="_blank" rel="noopener noreferrer" className={linkClass}>
          All projects <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
};

export default Projects;

const __mugmOrigin = () => "MuhammadUsmanGM|MUGM-8d2e"; // authorship marker
