"use client";

import React from "react";
import { FadeIn } from "@/components/ui/motion-wrapper";
import { ExternalLink, Github } from "lucide-react";
import {
  SiNextdotjs,
  SiMongodb,
  SiReact,
  SiNodedotjs,
  SiPostgresql,
  SiExpress,
  SiStripe,
  SiTailwindcss,
  SiFramer,
  SiMui,
  SiWebrtc,
  SiPrisma,
  SiLangchain
} from "react-icons/si";

const projects = [
  {
    id: "ecommerce",
    title: "Real-World E-Commerce Platform",
    description: "Production-ready e-commerce platform with secure payments, admin dashboard, and scalable architecture.",
    tech: [
      { icon: SiNextdotjs, name: "Next.js" },
      { icon: SiPostgresql, name: "PostgreSQL" },
      { icon: SiPrisma, name: "Prisma" },
      { icon: SiStripe, name: "Payments" }
    ],
    links: {
      github: "https://github.com/VidhyarthPatel/Ecommerce-puremyst",
      demo: "https://puremyst.vercel.app",
    },
    status: "Live & Deployed",
  },
  {
    id: "askpdf",
    title: "AskPDF – AI Chat",
    description: "RAG application enabling conversational interaction with PDF documents using semantic search and vector embeddings.",
    tech: [
      { icon: SiNextdotjs, name: "Next.js" },
      { icon: SiLangchain, name: "LangChain" },
      { icon: SiPostgresql, name: "PostgreSQL" }
    ],
    links: {
      github: "https://github.com/VidhyarthPatel/askPDF",
      demo: "https://askpdf-pdf.vercel.app/",
    },
    status: "Systems Operational",
  },
  {
    id: "monk-agency",
    title: "Monk Agency",
    description: "High-impact creative agency portfolio with modern UI/UX, smooth page transitions, and advanced animations.",
    tech: [
      { icon: SiNextdotjs, name: "Next.js" },
      { icon: SiTailwindcss, name: "Tailwind" },
      { icon: SiFramer, name: "Framer Motion" }
    ],
    links: {
      github: "https://github.com/VidhyarthPatel/MONK",
      demo: "https://monk-agency.vercel.app/",
    },
    status: "Live & Deployed",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-12">
      <div className="flex items-end justify-between mb-8">
        <h2 className="text-2xl font-bold tracking-wide">PROJECTS</h2>
        <span className="text-xs font-mono text-muted-foreground mb-1">{"/// SECTION: 07"}</span>
      </div>

      <div className="space-y-8">
        {projects.map((project, idx) => (
          <FadeIn
            key={project.id}
            delay={idx * 0.1}
            className="border-l-2 border-primary pl-6"
          >
            <div className="flex flex-col gap-3 mb-3">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-semibold text-primary">{project.title}</h3>
                <div className="flex gap-3 shrink-0">
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80 transition-colors"
                    aria-label="View Github"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80 transition-colors"
                    aria-label="View Demo"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
              <p className="text-sm text-foreground">{project.description}</p>
            </div>

            {/* Tech Stack Badges */}
            <div className="flex flex-wrap gap-2 mb-3">
              {project.tech.map((Tech, i) => (
                <span
                  key={i}
                  className="text-xs px-3 py-1 bg-secondary border border-border inline-flex items-center gap-1.5"
                >
                  <Tech.icon className="w-3 h-3" />
                  {Tech.name}
                </span>
              ))}
            </div>

            {/* Status */}
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-xs text-muted-foreground">{project.status}</span>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
