"use client";

import React from "react";
import Image from "next/image";
import { m, useReducedMotion } from "framer-motion";
import { Bot, Brain, BrainCircuit, Braces, Globe, Plug, Server, Workflow, type LucideIcon } from "lucide-react";

const _MUGM = Object.freeze({ b: 0x4D756861, g: "MuhammadUsmanGM" });

const categories: { title: string; icon: LucideIcon; techs: { name: string; iconPath?: string; icon?: LucideIcon }[] }[] = [
  {
    title: "AI",
    icon: Brain,
    techs: [
      { name: "AI Agents", icon: Bot },
      { name: "RAG", iconPath: "/icons/RAG.svg" },
      { name: "LLMs", icon: BrainCircuit },
      { name: "MCP", icon: Plug },
      { name: "LangChain", iconPath: "/icons/langchain.svg" },
      { name: "LangGraph", icon: Workflow },
      { name: "Qdrant", iconPath: "/icons/qdrant.svg" },
      { name: "Vector Databases", iconPath: "/icons/vector-db.svg" },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    techs: [
      { name: "Python", iconPath: "/icons/python.svg" },
      { name: "FastAPI", iconPath: "/icons/fastapi.svg" },
      { name: "Node.js", iconPath: "/icons/nodedotjs.svg" },
      { name: "PostgreSQL", iconPath: "/icons/postgresql.svg" },
      { name: "Redis", iconPath: "/icons/redis-original.svg" },
      { name: "Docker", iconPath: "/icons/docker.svg" },
    ],
  },
  {
    title: "Frontend",
    icon: Globe,
    techs: [
      { name: "TypeScript", iconPath: "/icons/typescript.svg" },
      { name: "JavaScript", icon: Braces },
      { name: "Next.js", iconPath: "/icons/nextdotjs.svg" },
      { name: "React", iconPath: "/icons/react.svg" },
    ],
  },
];

const Skills = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="skills" className="py-[clamp(3rem,6vw,4rem)] px-6 md:px-12 bg-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-[clamp(2rem,5vw,4rem)]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-accent" />
            <span className="text-accent text-xs font-black uppercase tracking-[0.3em]">Expertise</span>
          </div>
          <h2 className="text-[clamp(3rem,6vw,4.5rem)] font-black uppercase tracking-tighter text-text leading-[0.95]">
            Technical <br />
            <span className="text-accent italic">Skills</span>.
          </h2>
        </div>

        {/* Skills Grid - Three equally sized categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[clamp(1rem,2vw,1.5rem)]">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <m.article
                key={category.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: shouldReduceMotion ? 0 : index * 0.08 }}
                className="min-w-0 rounded-[clamp(1.25rem,2.5vw,2rem)] border border-border/70 bg-bg-2/50 p-[clamp(1.25rem,2.5vw,2rem)] shadow-sm hover:border-accent/30 transition-colors"
              >
                <div className="mb-5 flex flex-wrap items-center gap-3">
                  <div className="size-12 shrink-0 rounded-xl border border-accent/20 bg-accent/10 flex items-center justify-center">
                    <Icon className="size-6 text-accent" aria-hidden="true" />
                  </div>
                  <h3 className="font-dm text-[clamp(1.5rem,2vw,1.75rem)] font-black tracking-tight text-text leading-tight">
                    {category.title}
                  </h3>
                </div>

                <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,8.75rem),1fr))] gap-2.5 border-t border-border/60 pt-5">
                  {category.techs.map((tech) => (
                    <li key={tech.name} className="flex min-w-0 min-h-12 items-center gap-2.5 rounded-lg border border-border/60 bg-bg/65 px-3 py-2.5 hover:border-accent/30 transition-colors">
                      {tech.iconPath ? (
                        <div className="size-6 shrink-0 relative grayscale dark:invert">
                          <Image src={tech.iconPath} alt="" fill sizes="24px" className="object-contain" />
                        </div>
                      ) : tech.icon ? (
                        <tech.icon className="size-6 shrink-0 text-text-sub" aria-hidden="true" />
                      ) : null}
                      <span className="text-[0.8125rem] font-semibold text-text leading-snug break-words">{tech.name}</span>
                    </li>
                  ))}
                </ul>
              </m.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;

const __mugmOrigin = () => "MuhammadUsmanGM|MUGM-7e42"; // authorship marker
