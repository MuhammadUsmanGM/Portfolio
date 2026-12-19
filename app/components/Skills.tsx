"use client";

import React from "react";
import Image from "next/image";
import { m, useReducedMotion } from "framer-motion";
import { Brain, Globe, Server } from "lucide-react";

const _MUGM = Object.freeze({ b: 0x4D756861, g: "MuhammadUsmanGM" });

const categories = [
  {
    title: "AI & Backend",
    icon: Brain,
    techs: [
      { name: "Python", iconPath: "/icons/python.svg" },
      { name: "FastAPI", iconPath: "/icons/fastapi.svg" },
      { name: "RAG", iconPath: "/icons/RAG.svg" },
      { name: "LangChain", iconPath: "/icons/langchain.svg" },
      { name: "Qdrant", iconPath: "/icons/qdrant.svg" },
    ],
  },
  {
    title: "Full-Stack Development",
    icon: Globe,
    techs: [
      { name: "TypeScript", iconPath: "/icons/typescript.svg" },
      { name: "React", iconPath: "/icons/react.svg" },
      { name: "Next.js", iconPath: "/icons/nextdotjs.svg" },
      { name: "Node.js", iconPath: "/icons/nodedotjs.svg" },
    ],
  },
  {
    title: "Systems & Infrastructure",
    icon: Server,
    techs: [
      { name: "Rust", iconPath: "/icons/rust.svg" },
      { name: "Go", iconPath: "/icons/go.svg" },
      { name: "PostgreSQL", iconPath: "/icons/postgresql.svg" },
      { name: "Docker", iconPath: "/icons/docker.svg" },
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
                className="min-w-0 rounded-[clamp(1rem,2vw,1.5rem)] border border-border/70 bg-bg-2/50 p-[clamp(1.25rem,2.5vw,2rem)] shadow-sm"
              >
                <div className="mb-5 flex flex-wrap items-center gap-3">
                  <div className="size-11 shrink-0 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Icon className="size-5 text-accent" aria-hidden="true" />
                  </div>
                  <h3 className="font-dm text-[clamp(1.125rem,1.7vw,1.5rem)] font-bold tracking-tight text-text leading-tight">
                    {category.title}
                  </h3>
                </div>

                <ul className="grid grid-cols-2 md:grid-cols-1 xl:grid-cols-2 gap-x-3 gap-y-4 border-t border-border/60 pt-5">
                  {category.techs.map((tech) => (
                    <li key={tech.name} className="flex min-w-0 items-center gap-2.5">
                      <div className="size-6 shrink-0 relative grayscale dark:invert">
                        <Image src={tech.iconPath} alt="" fill sizes="24px" className="object-contain" />
                      </div>
                      <span className="text-sm font-medium text-text-sub leading-snug">{tech.name}</span>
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
