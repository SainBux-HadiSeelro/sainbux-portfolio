import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./Icons";
import { SectionPill, CircuitLineDecoration } from "./SignatureElements";
import { projectsData, isStreamlitApp, streamlitWakeNote, type Project } from "@/data/projects";

// The three projects shown on the home page, in display order
const featuredIds = ["maker-checker-loop", "ai-folio", "luvia-ecommerce"];

const featuredProjects = featuredIds
  .map((id) => projectsData.find((p) => p.id === id))
  .filter((p): p is Project => Boolean(p));

export default function FeaturedProjects() {
  return (
    <section
      id="featured-projects"
      className="py-24 md:py-32 relative bg-white border-b border-[#DCEBFC]"
    >
      <div className="absolute top-12 right-6 hidden md:block pointer-events-none">
        <CircuitLineDecoration orientation="right" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-4">
          <SectionPill title="FEATURED PROJECTS" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B1F5C] leading-[1.15]">
              Selected work
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5B6B8C] leading-relaxed">
              Three projects that show how I build: self-checking agent loops, multi-agent
              assistants, and AI inside a real product.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 self-start md:self-auto px-6 py-3 rounded-full text-sm font-semibold text-[#1553C7] bg-white border-2 border-[#1553C7]/40 hover:border-[#1553C7] hover:bg-[#F0F7FF] transition-all"
          >
            <span>View all {projectsData.length} projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              className="tech-card rounded-2xl overflow-hidden flex flex-col bg-white border border-[#DCEBFC] hover:-translate-y-1 hover:border-[#1EA7FF] hover:shadow-[0_16px_36px_-6px_rgba(21,83,199,0.12)] transition-all"
            >
              {project.image && (
                <div className="relative w-full aspect-[16/10] border-b border-[#DCEBFC] bg-[#0B1F5C]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                  {project.badge && (
                    <span className="absolute top-3 right-3 text-[10px] font-mono font-bold px-2.5 py-1 rounded-full text-[#1553C7] border border-[#CFE6FF] bg-white/95">
                      {project.badge}
                    </span>
                  )}
                </div>
              )}

              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <h3 className="font-heading text-lg font-extrabold text-[#0B1F5C] leading-snug mb-2">
                  {project.title}
                </h3>

                <dl className="space-y-2.5 text-xs sm:text-sm text-[#374967] leading-relaxed mb-5">
                  <div>
                    <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#1553C7]">
                      Problem
                    </dt>
                    <dd>{project.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#1553C7]">
                      What I built
                    </dt>
                    <dd>{project.solution}</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#F0F7FF] text-[#0B1F5C] border border-[#CFE6FF]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-4 border-t border-[#E8F1FC] flex items-center justify-between text-xs font-mono">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#1553C7] hover:text-[#0B1F5C]"
                  >
                    <span>Live demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#5B6B8C] hover:text-[#1553C7] font-semibold"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>Code</span>
                  </a>
                </div>
                {isStreamlitApp(project.liveUrl) && (
                  <p className="mt-2 text-[10px] sm:text-[11px] text-[#5B6B8C]">{streamlitWakeNote}</p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
