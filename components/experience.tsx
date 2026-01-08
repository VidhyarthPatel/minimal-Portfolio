import { FadeIn } from "@/components/ui/motion-wrapper";

export default function ExperienceSection() {
  const experiences = [
    {
      company: "Vedastik",
      role: "FRONTEND DEVELOPER",
      duration: "Dec 2024 - Feb 2025",
      location: "Freelance • Remote (United Kingdom)",
      badges: ["Frontend Development", "UI Engineering", "Performance Optimization"],
      highlights: [
        "Developed responsive and user-friendly interfaces using React.js and modern CSS frameworks",
        "Built reusable UI components following best practices for scalability and maintainability",
        "Collaborated with cross-functional teams to deliver production-ready frontend features under tight deadlines",
        "Improved user experience through performance optimization and accessibility enhancements"
      ],
    },
  ];


  return (
    <section id="experience" className="py-12">
      <div className="flex items-end justify-between mb-8">
        <h2 className="text-2xl font-bold tracking-wide">EXPERIENCE</h2>
        <span className="text-xs font-mono text-muted-foreground mb-1">{"/// SECTION: 05"}</span>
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
