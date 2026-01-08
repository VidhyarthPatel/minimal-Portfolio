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
  SiWebrtc
} from "react-icons/si";

const projects = [
  {
    id: "workloop",
    title: "WorkLoop",
    description: "A comprehensive team management & communication suite with real-time collaboration tools.",
    tech: [
      { icon: SiNextdotjs, name: "Next.js" },
      { icon: SiMongodb, name: "MongoDB" },
      { icon: SiWebrtc, name: "WebRTC" }
    ],
    links: {
      github: "https://github.com/vidhyarth/workloop",
      demo: "#",
    },
    status: "Systems Operational",
  },
  {
    id: "second-brain",
    title: "Second Brain",
    description: "Personal knowledge capture system designed to organize your digital life efficiently.",
    tech: [
      { icon: SiReact, name: "React" },
      { icon: SiNodedotjs, name: "Node.js" },
      { icon: SiMui, name: "MUI" }
    ],
    links: {
      github: "https://github.com/vidhyarth/second-brain",
      demo: "#",
    },
    status: "Maintenance Mode",
  },
  {
    id: "portfolio",
    title: "Portfolio",
    description: "My digital identity & showcase, built with modern web technologies and animations.",
    tech: [
      { icon: SiNextdotjs, name: "Next.js" },
      { icon: SiFramer, name: "Framer Motion" },
      { icon: SiTailwindcss, name: "Tailwind" }
    ],
    links: {
      github: "https://github.com/vidhyarth/portfolio",
      demo: "https://vidhyarthpatel.com",
    },
    status: "Live & Deployed",
  },
  {
    id: "ecommerce",
    title: "Shop.exe",
    description: "Full-stack digital marketplace with secure payments and inventory management.",
    tech: [
      { icon: SiPostgresql, name: "Postgres" },
      { icon: SiExpress, name: "Express" },
      { icon: SiStripe, name: "Stripe" }
    ],
    links: {
      github: "https://github.com/vidhyarth/ecommerce",
      demo: "#",
    },
    status: "Under Development",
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
            <div className="flex items-start justify-between flex-wrap gap-3 mb-3">
              <div>
                <h3 className="text-xl font-semibold text-primary">{project.title}</h3>
                <p className="text-sm text-foreground mt-2">{project.description}</p>
              </div>
              <div className="flex gap-3">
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
