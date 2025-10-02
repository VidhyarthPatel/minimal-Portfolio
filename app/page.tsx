import AnimatedWrapper from "@/components/animationWrapper";
import ExperienceSection from "@/components/experience";
import Hero from "@/components/hero";
import Projects from "@/components/projects";
import Technologies from "@/components/technologies";

export default function Home() {
  return (
    <div className="mx-auto w-[40vw]">

    <AnimatedWrapper>
      <Hero />
      <Technologies />
      <ExperienceSection />
      <Projects />
    </AnimatedWrapper>
    </div>
  );
}
