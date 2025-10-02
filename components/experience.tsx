import { JSX } from 'react';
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
//   SiAmazonaws,
  SiBun
} from 'react-icons/si'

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
//   AWS: <SiAmazonaws className="text-lg text-yellow-500" />,
  Bun: <SiBun className="text-lg text-gray-300" />,
};

const experiences = [
  {
    company: "Vedastik (Startup)",
    role: "Frontend Developer",
    duration: "December 2024 - February 2025",
    location: "United States (Remote)",
    technologies: [
      "Next.js",
      "Tailwind CSS",
      "TypeScript",
      "React",
      "Figma",
      "Vercel",
      "AWS",
      "Postman",
      "Bun",
    ],
    highlights: [
      "Architected and developed the complete frontend infrastructure for the platform, a comprehensive solution for creating and managing promotional campaigns.",
      "Led a comprehensive codebase refactoring initiative that improved maintainability, scalability, and development velocity across the entire platform.",
      "Integrated and optimized backend API connections, implementing efficient data fetching strategies and error handling mechanisms.",
      "Enhanced user experience and interface design through implementation of consistent design systems, accessibility standards, and performance optimizations.",
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section className="py-12 max-w-4xl mx-auto px-">
      <h2 className="text-3xl font-bold mb-8">Experience</h2>
      <div className="space-y-10">
        {experiences.map((exp, idx) => (
          <div 
            key={idx} 
            className="p-6 bg-neutral-900 rounded-2xl shadow-md border border-neutral-800"
          >
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <h3 className="text-xl font-semibold">{exp.company}</h3>
                <p className="text-sm text-neutral-400">{exp.role}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-neutral-300">{exp.duration}</p>
                <p className="text-xs text-neutral-500">{exp.location}</p>
              </div>
            </div>

            {/* Technologies */}
            <div className="flex flex-wrap gap-3 mt-4">
              {exp.technologies.map((tech, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-3 py-1 bg-[#242323] rounded-[7px] border border-dashed border-gray-600 hover:bg-gray-700 transition-colors"
                >
                  {techIcons[tech] || null}
                  <span className="text-sm text-white">{tech}</span>
                </div>
              ))}
            </div>

            {/* Highlights */}
            <ul className="mt-4 list-disc list-inside space-y-2 text-neutral-300 text-sm">
              {exp.highlights.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
