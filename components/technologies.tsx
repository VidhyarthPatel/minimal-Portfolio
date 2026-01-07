"use client";

import React from "react";
import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiPrisma,
  SiDocker,
  SiWebrtc,
  SiVercel,
  SiGit,
  SiGithub,
  SiLangchain,
  SiTailwindcss,
  SiSocketdotio
} from "react-icons/si";
import { motion } from "motion/react";

function Technologies() {
  const technologies = [
    { icon: SiJavascript, name: "JavaScript" },
    { icon: SiTypescript, name: "TypeScript" },
    { icon: SiReact, name: "React" },
    { icon: SiNextdotjs, name: "Next.js" },
    { icon: SiNodedotjs, name: "Node.js" },
    { icon: SiExpress, name: "Express.js" },
    { icon: SiPostgresql, name: "PostgreSQL" },
    { icon: SiMongodb, name: "MongoDB" },
    { icon: SiPrisma, name: "Prisma" },
    { icon: SiWebrtc, name: "WebRTC" },
    { icon: SiDocker, name: "Docker" },
    { icon: SiVercel, name: "Vercel" },
    { icon: SiGit, name: "Git" },
    { icon: SiGithub, name: "GitHub" },
    { icon: SiLangchain, name: "LangChain" },
    { icon: SiTailwindcss, name: "TailwindCSS" },
    { icon: SiSocketdotio, name: "Socket.io" }
  ];

  return (
    <section id="tech-stack" className="py-12">
      <div className="flex items-end justify-between mb-6">
        <h2 className="text-2xl font-bold tracking-wide">TECH STACK</h2>
        <span className="text-xs font-mono text-muted-foreground mb-1">
          {"/// SECTION: 02"}
        </span>
      </div>

      <motion.div
        className="flex flex-wrap gap-3"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.05 },
          },
        }}
      >
        {technologies.map((tech, i) => (
          <motion.div
            key={i}
            variants={{
              hidden: { opacity: 0, scale: 0.8 },
              visible: { opacity: 1, scale: 1 },
            }}
            className="px-4 py-2 bg-secondary border border-border text-sm hover:border-primary transition-colors inline-flex items-center gap-2"
          >
            <tech.icon className="w-4 h-4" />
            {tech.name}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export default Technologies;
