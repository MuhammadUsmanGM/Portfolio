"use client";

import React from "react";
import { m } from "framer-motion";
import { 
  ArrowLeft, 
  Github, 
  Cpu, 
  ShieldCheck, 
  Zap, 
  Bot, 
  Layers, 
  Lock, 
  Activity,
  Workflow,
  MessageSquare,
  Globe,
  Database,
  Search,
  Terminal,
  Code,
  Share2
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import CodeBlock from "../../components/CodeBlock";

const _MUGM = Object.freeze({ b: 0x4D756861, g: "MuhammadUsmanGM" });

const AutonomaCaseStudy = () => {
  const architecturalLayers = [
    {
      title: "1. Messaging Channels",
      icon: MessageSquare,
      content: "Connects Telegram, WhatsApp, Discord and Gmail to the same agent and conversation memory."
    },
    {
      title: "2. Persistent Memory",
      icon: Database,
      content: "Uses local SQLite FTS5 search to retrieve past conversations, preferences and relevant context."
    },
    {
      title: "3. Tool Execution",
      icon: Workflow,
      content: "Supports tools for web search, file operations and commands, with activity logging and execution controls."
    },
    {
      title: "4. Live Web Dashboard",
      icon: Activity,
      content: "A React dashboard for inspecting memory, viewing tasks, changing prompts and monitoring activity."
    }
  ];

  const highlights = [
    { label: "npm downloads", value: "2,400+", detail: "Recorded portfolio figure" },
    { label: "GitHub stars", value: "2", detail: "Recorded Dec 20, 2026" },
    { label: "Repository version", value: "v1.0.7", detail: "package.json · Dec 20, 2026" },
    { label: "Channels", value: "4", detail: "Telegram, WhatsApp, Discord, Gmail" }
  ];

  return (
    <main className="min-h-screen bg-bg text-text pt-32 pb-24 px-6 md:px-12 selection:bg-accent selection:text-bg">
      {/* Dynamic Grid Background */}
      <div className="fixed inset-0 opacity-[0.1] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(rgba(201,150,12,0.4) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      
      {/* Background Decor */}
      <div className="fixed top-[-20%] left-[-10%] w-[600px] h-[600px] bg-accent/10 blur-[150px] rounded-full pointer-events-none hidden md:block" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Navigation */}
        <Link href="/#work">
          <m.div 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 text-muted hover:text-accent transition-colors mb-12 group cursor-pointer"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-xs font-black uppercase tracking-widest">Back to Projects</span>
          </m.div>
        </Link>

        {/* Header */}
        <header className="mb-24">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-accent/15 text-accent text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-tighter border border-accent/30 flex items-center gap-2">
                <Bot size={12} /> Open-Source Platform
              </span>
              <span className="text-muted text-[11px] font-black uppercase tracking-[0.2em] font-mono">MIT LICENSE • TYPESCRIPT & PYTHON</span>
            </div>
            
            <h1 className="text-[clamp(3.5rem,9vw,6.5rem)] font-bebas leading-[0.88] uppercase tracking-tighter mb-10">
              AUTONOMA <span className="text-accent italic">— PERSONAL AI AGENT.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-text-sub max-w-3xl leading-relaxed font-medium">
              An open-source personal AI agent across Telegram, WhatsApp, Discord and Gmail, with persistent memory and a live dashboard.
            </p>
          </m.div>
        </header>

        {/* Key Metrics Grid */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-32">
          {highlights.map((item, i) => (
            <m.div 
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
              className="p-8 bg-bg-2 border border-border/50 rounded-3xl text-center flex flex-col items-center justify-center hover:border-accent/40 transition-all group"
            >
              <span className="text-4xl md:text-5xl font-bebas text-accent group-hover:scale-110 transition-transform">{item.value}</span>
              <span className="text-[10px] font-black uppercase tracking-widest text-text mt-2">{item.label}</span>
              <span className="text-[9px] font-bold text-muted uppercase mt-1 tracking-tight">{item.detail}</span>
            </m.div>
          ))}
        </section>

        {/* Why Autonoma Section */}
        <section className="mb-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
           <div className="lg:col-span-12">
               <div className="flex items-center gap-4 mb-10">
                 <h2 className="text-4xl font-bebas uppercase tracking-tight">Project Overview</h2>
                 <div className="flex-1 h-[1px] bg-border/40" />
              </div>
              <div className="p-10 rounded-[2.5rem] bg-bg-2 border border-border/50 relative overflow-hidden group">
                 <div className="relative z-10 text-xl text-text-sub leading-relaxed max-w-4xl">
                    Autonoma connects multiple messaging services to a shared agent, with a local memory store and a web interface for inspecting activity. The project explores how persistent context and tool execution can be combined in a multi-channel assistant.
                 </div>
                 <Layers className="absolute right-[-50px] bottom-[-50px] w-64 h-64 text-accent/5 -rotate-12 pointer-events-none" />
              </div>
           </div>
        </section>

        {/* 4 Core Features */}
        <section className="mb-32">
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-4xl font-bebas uppercase tracking-tight">How It Works</h2>
            <div className="flex-1 h-[1px] bg-border/40" />
            <Workflow size={24} className="text-accent" />
          </div>

          <div className="relative aspect-video rounded-[2rem] overflow-hidden border border-border/50 bg-bg-2 shadow-2xl group mb-20">
             <Image 
                src="/projects/autonoma-arch.svg" 
                alt="Autonoma System Architecture" 
                fill 
                unoptimized
                className="object-cover"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-bg-2/40 to-transparent pointer-events-none" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {architecturalLayers.map((layer, i) => {
              const Icon = layer.icon;
              return (
                <m.div 
                  key={layer.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="p-8 bg-bg-2 border border-border/50 rounded-3xl hover:bg-white/5 transition-all group relative overflow-hidden"
                >
                  <div className="relative z-10 flex flex-col gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-accent text-bg flex items-center justify-center group-hover:rotate-6 transition-transform">
                      <Icon size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg font-black uppercase tracking-tighter text-text mb-3">{layer.title}</h4>
                      <p className="text-sm text-text-sub leading-relaxed font-medium">
                        {layer.content}
                      </p>
                    </div>
                  </div>
                  <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
                     <span className="text-8xl font-bebas">{i + 1}</span>
                  </div>
                </m.div>
              );
            })}
          </div>
        </section>

        {/* Quick Start Code */}
        <section className="mb-32">
           <div className="flex items-center gap-4 mb-12">
            <h2 className="text-4xl font-bebas uppercase tracking-tight">Quick Setup</h2>
            <div className="flex-1 h-[1px] bg-border/50" />
            <Cpu size={24} className="text-accent" />
          </div>

          <CodeBlock 
            filename="quickstart.sh"
            code={`# 1. Install globally via npm
npm install -g autonoma-ai

# 2. Add your API key and launch
export OPENROUTER_API_KEY=your_key_here
autonoma

# 3. Autonoma runs your assistant and opens the live web dashboard on http://localhost:8766`}
          />
        </section>

        {/* Engineering Decisions */}
        <section className="mb-32 bg-bg-2 border border-border/50 rounded-[3rem] p-12 relative overflow-hidden">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10">
              <div className="space-y-8">
                 <h2 className="text-4xl font-bebas uppercase tracking-tight">Engineering Decisions</h2>
                 <div className="space-y-4">
                    <div className="flex items-start gap-4">
                       <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                       <p className="text-sm text-text-sub leading-relaxed">
                          <strong className="text-text block mb-1">Local SQLite Memory</strong>
                          SQLite FTS5 provides local full-text search for retrieving relevant past messages without requiring an external vector database.
                       </p>
                    </div>
                    <div className="flex items-start gap-4">
                       <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                       <p className="text-sm text-text-sub leading-relaxed">
                          <strong className="text-text block mb-1">Web Dashboard</strong>
                          The Python agent runs asynchronously and reports activity to a React dashboard over WebSockets.
                       </p>
                    </div>
                 </div>
              </div>

              <div className="space-y-8">
                 <h2 className="text-4xl font-bebas uppercase tracking-tight">Design Focus</h2>
                 <p className="text-lg text-text-sub leading-relaxed italic border-l-2 border-accent/20 pl-8">
                    The design focuses on shared conversation context, local memory and visibility into agent activity.
                 </p>
              </div>
           </div>
           
           {/* Abstract Decorative Element */}
           <div className="absolute top-[-50px] right-[-50px] w-96 h-96 bg-accent/5 rounded-full blur-[80px]" />
        </section>

        {/* Closing CTA */}
        <footer className="text-center pt-20 border-t border-border/50">
           <div className="flex flex-wrap justify-center gap-4">
           <Link href="https://github.com/MuhammadUsmanGM/autonoma" target="_blank" rel="noopener noreferrer">
             <m.div 
               whileHover={{ scale: 1.05 }}
               className="inline-flex items-center gap-4 bg-accent text-bg px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest shadow-[0_15px_40px_rgba(245,166,35,0.25)]"
             >
               GitHub <Github size={18} />
             </m.div>
           </Link>
           <Link href="https://www.npmjs.com/package/autonoma-ai" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-bg-2 text-text border border-border px-8 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:border-accent/40 transition-colors">
             npm package <Code size={18} />
           </Link>
           </div>
           <p className="mt-8 text-muted text-[10px] font-black uppercase tracking-[0.4em]">
              MIT LICENSE
           </p>
        </footer>
      </div>
    </main>
  );
};

export default AutonomaCaseStudy;

const __mugmOrigin = () => "MuhammadUsmanGM|MUGM-7e42";
