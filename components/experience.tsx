import { FadeIn } from "@/components/ui/motion-wrapper";

export default function ExperienceSection() {
  const experiences = [
    {
      company: "Neer Technologies",
      role: "FULL STACK DEVELOPER",
      duration: "May 2025 - Present",
      location: "Internship • Pune, Maharashtra (Remote)",
      badges: ["Front-End Development", "Back-End Development"],
      highlights: [
        "Developed full-stack web applications using React, Next.js, and TypeScript",
        "Built RESTful APIs with Node.js and Express for seamless data integration",
        "Implemented responsive UI designs with Tailwind CSS and modern web standards",
        "Collaborated with cross-functional teams to deliver high-quality software solutions"
      ],
    },
    {
      company: "LISYS Technocraft",
      role: "PYTHON (AI AND ML) INTERN",
      duration: "Mar 2024 - Sep 2024",
      location: "Internship • 7 mos • Pune",
      badges: ["AI Engineering", "Healthcare Analytics", "Data Pipelines"],
      highlights: [
        "Contributed to meaningful AI projects including predictive models for patient readmissions",
        "Created and executed AI models emphasizing healthcare analytics",
        "Assisted in refining data pipelines and worked with cross-functional teams to deliver impactful solutions"
      ],
    },
    {
      company: "Citta Hub",
      role: "CHIEF EXECUTIVE OFFICER",
      duration: "Dec 2020 - Apr 2022",
      location: "Self-employed • 1 yr 5 mos • India",
      badges: ["Game Development", "Artificial Intelligence"],
      highlights: [
        "Led strategic initiatives and managed operations for technology-focused startup",
        "Developed innovative solutions in game development and AI applications",
        "Built and managed cross-functional teams to deliver cutting-edge products"
      ],
    },
  ];

  return (
    <section id="experience" className="py-12">
      <div className="flex items-end justify-between mb-8">
        <h2 className="text-2xl font-bold tracking-wide">EXPERIENCE</h2>
        <span className="text-xs font-mono text-muted-foreground mb-1">/// SECTION: 04</span>
      </div>

      <div className="space-y-8">
        {experiences.map((exp, idx) => (
          <FadeIn
            key={idx}
            delay={idx * 0.1}
            className="border-l-2 border-primary pl-6"
          >
            <div className="flex items-start justify-between flex-wrap gap-3 mb-3">
              <div>
                <h3 className="text-xl font-semibold text-primary">{exp.role}</h3>
                <p className="text-sm text-primary mt-1">{exp.company}</p>
                <p className="text-xs text-muted-foreground mt-1">{exp.location}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-foreground">{exp.duration}</p>
              </div>
            </div>

            {/* Role Badges */}
            {exp.badges && (
              <div className="flex flex-wrap gap-2 mb-4">
                {exp.badges.map((badge, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 bg-secondary border border-border"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            )}

            {/* Highlights */}
            <ul className="space-y-2 text-foreground text-sm">
              {exp.highlights.map((point, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
