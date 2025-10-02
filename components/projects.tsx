import React from "react";
import { Github, Globe } from "lucide-react";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiFigma,
  SiVercel,
  SiPostman,
  SiGit,
  SiGithub,
  SiFramer,
  SiMui,
} from "react-icons/si";
import { JSX } from "react/jsx-dev-runtime";

// 🔥 Tech Icon Mapping
const techIcons: Record<string, JSX.Element> = {
  HTML: <SiHtml5 className="text-lg text-orange-500" />,
  CSS: <SiCss3 className="text-lg text-blue-500" />,
  JavaScript: <SiJavascript className="text-lg text-yellow-400" />,
  TypeScript: <SiTypescript className="text-lg text-blue-600" />,
  React: <SiReact className="text-lg text-cyan-400" />,
  "Next.js": <SiNextdotjs className="text-lg text-white" />,
  "Tailwind CSS": <SiTailwindcss className="text-lg text-cyan-500" />,
  "Node.js": <SiNodedotjs className="text-lg text-green-600" />,
  Express: <SiExpress className="text-lg text-gray-400" />,
  PostgreSQL: <SiPostgresql className="text-lg text-blue-700" />,
  MongoDB: <SiMongodb className="text-lg text-green-500" />,
  Figma: <SiFigma className="text-lg text-purple-500" />,
  Vercel: <SiVercel className="text-lg text-white" />,
  Postman: <SiPostman className="text-lg text-orange-400" />,
  Git: <SiGit className="text-lg text-orange-500" />,
  GitHub: <SiGithub className="text-lg" />,
  "Framer Motion": <SiFramer className="text-lg text-pink-500" />,
  "Material UI": <SiMui className="text-lg text-blue-500" />,
};

const projects = [
  {
    title: "WorkLoop",
    description:
      "A team management and communication platform with task assignment, dashboards, chat, and video calls.",
    technologies: ["Next.js", "Tailwind CSS", "MongoDB", "Express", "Node.js"],
    github: "https://github.com/vidhyarth/workloop",
    demo: "#",
  },
  {
    title: "Second Brain",
    description:
      "A productivity app to save notes, embedded tweets, and YouTube videos with JWT authentication.",
    technologies: ["React", "Next.js", "MongoDB", "Material UI"],
    github: "https://github.com/vidhyarth/second-brain",
    demo: "#",
  },
  {
    title: "Portfolio Website",
    description:
      "Personal portfolio built with Next.js, Tailwind, and Framer Motion showcasing projects and experience.",
    technologies: ["Next.js", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/vidhyarth/portfolio",
    demo: "https://vidhyarthpatel.com",
  },
  {
    title: "E-Commerce Store",
    description:
      "Full-stack e-commerce app with authentication, product management, and cart functionality.",
    technologies: ["React", "Express", "PostgreSQL", "Node.js"],
    github: "https://github.com/vidhyarth/ecommerce",
    demo: "#",
  },
];

export default function Projects() {
  return (
    <section className=" mx-auto">
      <h2 className="text-3xl font-bold mb-8">Projects</h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
        {projects.map((project, idx) => (
          <div
            key={idx}
            className="p-6 bg-neutral-900 rounded-2xl shadow-md border border-neutral-800 flex flex-col"
          >
            <div>
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="text-neutral-400 text-sm mt-2">{project.description}</p>

              {/* Technologies with logos */}
              <div className="flex flex-wrap gap-2 mt-4">
                {project.technologies.map((tech, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 px-3 py-1 bg-[#242323] rounded-[7px] border border-dashed border-gray-600 text-white text-xs"
                  >
                    {techIcons[tech] || null}
                    <span>{tech}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Links pinned to bottom */}
            <div className="flex gap-4 mt-auto pt-5">
              <a
                href={project.github}
                target="_blank"
                className="flex items-center gap-1 text-sm text-gray-300 hover:text-white transition"
              >
                <Github className="w-4 h-4" /> Code
              </a>
              <a
                href={project.demo}
                target="_blank"
                className="flex items-center gap-1 text-sm text-gray-300 hover:text-white transition"
              >
                <Globe className="w-4 h-4" /> Live
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
