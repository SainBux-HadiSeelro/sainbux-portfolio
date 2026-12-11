"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Briefcase,
  TerminalSquare,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Sparkles,
  Layers,
  Cpu,
  Workflow,
  Zap,
  X,
} from "lucide-react";
import { SectionPill, CircuitLineDecoration } from "./SignatureElements";

export default function About() {
  const [portraitOpen, setPortraitOpen] = useState(false);

  // Close the enlarged portrait with Escape
  useEffect(() => {
    if (!portraitOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPortraitOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [portraitOpen]);

  const tenets = [
    {
      icon: Workflow,
      title: "Smart AI Teamwork",
      desc: "Specialized AI agents collaborating on complex end-to-end tasks.",
    },
    {
      icon: Cpu,
      title: "Direct Data & Tool Integration",
      desc: "Securely connecting LLMs to databases, APIs, and real-time tools.",
    },
    {
      icon: Layers,
      title: "Self-Checking & Error Correction",
      desc: "Closed-loop safety systems that auto-verify and correct errors.",
    },
    {
      icon: Zap,
      title: "Fast, Reliable & Cost-Efficient",
      desc: "Optimized pipelines for low latency and minimal token spend.",
    },
  ];

  const quickStats = [
    {
      label: "Current Position",
      value: "AI Engineer @ Morphelabs",
      sub: "Remote • Feb 2026 – Present",
      icon: Briefcase,
      color: "text-[#1553C7]",
      bg: "bg-[#EAF4FF]",
      border: "border-[#CFE6FF]",
    },
    {
      label: "Architecture Focus",
      value: "Autonomous AI & Agents",
      sub: "Multi-Agent Pipelines & Systems",
      icon: Sparkles,
      color: "text-[#1EA7FF]",
      bg: "bg-[#F0F7FF]",
      border: "border-[#CFE6FF]",
    },
    {
      label: "Daily Agentic CLI Tooling",
      value: "Claude Code, OpenCode & Antigravity",
      sub: "Gemini CLI, Codex, Google AI Studio, Kiro",
      icon: TerminalSquare,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      border: "border-emerald-200",
    },
    {
      label: "Base Location & Availability",
      value: "Clifton, Karachi, Pakistan",
      sub: "Forward Deployed • Global Remote Ready",
      icon: MapPin,
      color: "text-amber-600",
      bg: "bg-amber-50",
      border: "border-amber-200",
    },
  ];

  const techBadges = [
    "Python",
    "OpenAI SDK",
    "Pydantic",
    "Model Context Protocol (MCP)",
    "TypeScript",
    "Next.js (App Router)",
    "FastAPI",
    "Streamlit",
    "Docker",
    "n8n Workflows",
    "AsyncIO",
    "Structured Outputs",
  ];

  return (
    <section id="about" className="py-24 md:py-32 relative bg-gradient-to-b from-[#F8FBFF] via-white to-[#F8FBFF] border-b border-[#DCEBFC]">
      {/* Circuit accent decoration */}
      <div className="absolute top-12 right-6 hidden md:block pointer-events-none">
        <CircuitLineDecoration orientation="right" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Signature Gradient Pill Label */}
        <div className="mb-4">
          <SectionPill title="ABOUT // PROFILE" />
        </div>

        {/* Section Heading */}
        <div className="mb-12 max-w-4xl">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B1F5C] leading-[1.15]">
            Building intelligent AI systems that think, take action, and automate work.
          </h2>
          <div className="flex flex-wrap items-center gap-2 mt-4 text-xs font-mono text-[#5B6B8C]">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF4FF] text-[#1553C7] font-semibold border border-[#CFE6FF]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Agentic AI Engineer &amp; Forward Deployed Engineer
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F8FBFF] text-[#5B6B8C] border border-[#DCEBFC]">
              <MapPin className="w-3.5 h-3.5 text-[#1553C7]" />
              Clifton, Karachi, Pakistan
            </span>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {quickStats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25, delay: i * 0.05 }}
                className={`p-4 rounded-2xl ${stat.bg} border ${stat.border} shadow-2xs flex flex-col justify-between`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono uppercase font-bold tracking-wider text-[#5B6B8C]">
                    {stat.label}
                  </span>
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <div>
                  <div className="font-heading font-extrabold text-sm sm:text-base text-[#0B1F5C] leading-snug">
                    {stat.value}
                  </div>
                  <div className="text-[11px] font-mono text-[#5B6B8C] mt-1 truncate">
                    {stat.sub}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Main narrative */}
          <div className="lg:col-span-7 space-y-5 text-[#1E2A44] text-base leading-relaxed">
            <p>
              I am an <strong className="text-[#0B1F5C] font-bold">AI Engineer</strong> and{" "}
              <strong className="text-[#1553C7] font-bold">Forward Deployed Builder</strong> designing autonomous systems that go far beyond basic chatbots. I specialize in multi-agent workflows that <strong className="text-[#0B1F5C] font-semibold">plan, call tools, and auto-correct errors</strong> with deterministic reliability.
            </p>

            <p>
              Currently engineering AI at <strong className="text-[#0B1F5C] font-semibold">Morphelabs (Remote)</strong>, connecting models directly to enterprise databases, APIs, and client-facing interfaces with minimal latency and strict cost efficiency.
            </p>

            {/* Tech Badges Strip */}
            <div className="pt-2">
              <div className="text-xs font-mono font-bold text-[#0B1F5C] uppercase tracking-wider mb-3">
                Core Production Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {techBadges.map((badge) => (
                  <span
                    key={badge}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-[#F0F7FF] text-[#1553C7] border border-[#CFE6FF] shadow-2xs hover:bg-[#EAF4FF] transition-colors"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Doodle Portrait: polaroid-style card */}
            <motion.figure
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
              className="mx-auto lg:mx-0 w-full max-w-[340px] p-3 pb-4 rounded-2xl bg-white border border-[#DCEBFC] shadow-lg shadow-[#1553C7]/10 -rotate-1 hover:rotate-0 hover:border-[#1EA7FF] transition-all duration-300"
            >
              <button
                type="button"
                onClick={() => setPortraitOpen(true)}
                aria-label="Open portrait in full size"
                className="relative block w-full aspect-[800/854] rounded-xl overflow-hidden bg-[#FAF7F0] cursor-zoom-in"
              >
                <Image
                  src="/portrait.webp"
                  alt="Sain Bux, hand-drawn doodle portrait"
                  fill
                  sizes="(min-width: 1024px) 340px, 90vw"
                  className="object-cover object-top"
                />
              </button>
              <figcaption className="mt-3 text-center text-xs font-mono text-[#5B6B8C]">
                <span className="text-[#1553C7]">{"//"}</span> the human behind the agents
              </figcaption>
            </motion.figure>
          </div>

          {/* Core Highlights Card */}
          <div className="lg:col-span-5">
            <div className="tech-card rounded-2xl p-6 sm:p-7 space-y-5 bg-gradient-to-b from-white to-[#F8FBFF] border border-[#DCEBFC] shadow-sm">
              <div className="flex items-center justify-between pb-3.5 border-b border-[#E8F1FC]">
                <div className="text-xs font-mono uppercase tracking-wider text-[#0B1F5C] font-bold flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#1553C7]" />
                  <span>What I Focus On</span>
                </div>
                <span className="text-[11px] font-mono font-semibold text-[#1553C7] bg-[#EAF4FF] px-2.5 py-0.5 rounded-full border border-[#CFE6FF]">
                  Core Strengths
                </span>
              </div>

              <div className="space-y-3.5">
                {tenets.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-white border border-[#E2EEFC] shadow-2xs hover:border-[#1EA7FF] hover:shadow-xs transition-all group"
                    >
                      <div className="flex items-center gap-2 font-bold text-[#0B1F5C] text-sm mb-1 group-hover:text-[#1553C7] transition-colors">
                        <div className="w-6 h-6 rounded-md bg-[#EAF4FF] flex items-center justify-center text-[#1553C7] shrink-0">
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <span>{item.title}</span>
                      </div>
                      <p className="text-xs text-[#5B6B8C] leading-relaxed pl-8">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-[#E8F1FC] flex items-center justify-between text-xs font-mono text-[#5B6B8C]">
                <span>System Reliability</span>
                <span className="text-emerald-600 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified &amp; Error-Tested
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Full-size portrait viewer */}
      {portraitOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Portrait of Sain Bux"
          onClick={() => setPortraitOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#06163D]/85 backdrop-blur-sm p-4 cursor-zoom-out"
        >
          <button
            type="button"
            onClick={() => setPortraitOpen(false)}
            aria-label="Close portrait"
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20"
          >
            <X className="w-5 h-5" />
          </button>
          <Image
            src="/portrait.webp"
            alt="Sain Bux, hand-drawn doodle portrait"
            width={800}
            height={854}
            sizes="(min-width: 800px) 800px, 95vw"
            className="w-auto h-auto max-w-full max-h-[90vh] rounded-2xl shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
