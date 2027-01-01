"use client";

import React from "react";
import { m, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github, Layers3, Package } from "lucide-react";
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
  version?: string;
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
    version: "v1.0.7",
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
    github: "https://github.com/MuhammadUsmanGM/CodeLens",
    npm: "https://www.npmjs.com/package/@muhammadusmangm/codelens",
    banner: "matrix",
  },
  {
    title: "code-stick",
    subtitle: "Offline AI coding assistant",
    description: "Runs an AI coding assistant and its model from a USB drive. After setup, it works offline on supported Windows, Mac, and Linux computers.",
    tech: ["TypeScript", "Node.js", "Ollama", "OpenCode"],
    proof: [
      { value: "1,900+", label: "npm downloads" },
      { value: "66", label: "GitHub stars" },
    ],
    version: "v0.4.0",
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
  {
    title: "2026 in Code",
    subtitle: "Interactive year in review",
    description: "A look back at my first year as a professional developer. Scroll through a 3D desk to explore my open source projects, freelance work, and what I learned.",
    tech: ["Next.js", "React", "TypeScript", "Three.js"],
    website: "https://2026.muhammadusmangm.dev",
    banner: "wave",
    customVisual: "/projects/2026-in-code.jpg",
  },
];

const linkClass = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-bg-2/50 px-3.5 py-2 text-[0.8125rem] font-semibold text-text hover:border-accent/60 hover:bg-bg-2 hover:text-accent transition-colors focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4";
const archiveCardClass = "group flex min-w-0 flex-col justify-between gap-5 rounded-[clamp(1rem,2vw,1.5rem)] border border-border/70 bg-bg-2/50 p-[clamp(1.25rem,3vw,2rem)] shadow-sm transition-colors hover:border-accent/50 hover:bg-bg-2 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4";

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
              <h3 className="font-dm text-[clamp(2.25rem,4vw,3.5rem)] font-black tracking-[-0.045em] text-text leading-[1.05] mb-3">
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
                  <dl className="flex flex-wrap items-baseline gap-x-5 gap-y-1 text-sm">
                    {project.proof.map(({ value, label }) => (
                      <div key={label} className="flex items-baseline gap-1.5">
                        <dt className="text-text-sub order-2">{label}</dt>
                        <dd className="font-semibold tabular-nums text-text">{value}</dd>
                      </div>
                    ))}
                    {project.version && (
                      <div>
                        <dt className="sr-only">Version</dt>
                        <dd className="text-text-sub tabular-nums">{project.version}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2.5">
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
                    {new URL(project.website).hostname} <ArrowUpRight className="size-4" aria-hidden="true" />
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
                    alt={`${project.title} preview`}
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
      <div className="max-w-7xl mx-auto pt-[clamp(1.5rem,4vw,3rem)] grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {/* Split Card 1: GitHub / Source */}
        <a href="https://github.com/MuhammadUsmanGM" target="_blank" rel="noopener noreferrer" className={archiveCardClass}>
          <div className="flex items-center justify-between">
            <Github className="size-7 text-accent" aria-hidden="true" />
            <ArrowUpRight className="size-5 text-muted group-hover:text-accent motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-safe:transition-transform" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-dm text-[clamp(1.5rem,2.5vw,2rem)] font-bold tracking-tight text-text">GitHub</h3>
            <p className="mt-1 text-sm text-text-sub break-words">github.com/MuhammadUsmanGM</p>
          </div>
        </a>
        {/* Split Card 2: Archive / Vault */}
        <a href="https://projects.muhammadusmangm.dev/" target="_blank" rel="noopener noreferrer" className={archiveCardClass}>
          <div className="flex items-center justify-between">
            <Layers3 className="size-7 text-accent" aria-hidden="true" />
            <ArrowUpRight className="size-5 text-muted group-hover:text-accent motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-safe:transition-transform" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-dm text-[clamp(1.5rem,2.5vw,2rem)] font-bold tracking-tight text-text">All Projects</h3>
            <p className="mt-1 text-sm text-text-sub break-words">projects.muhammadusmangm.dev</p>
          </div>
        </a>
      </div>
    </section>
  );
};

export default Projects;

const __mugmOrigin = () => "MuhammadUsmanGM|MUGM-8d2e"; // authorship marker
