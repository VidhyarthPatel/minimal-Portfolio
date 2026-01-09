import ExperienceSection from "@/components/experience";
import Hero from "@/components/hero";
import Projects from "@/components/projects";
import Technologies from "@/components/technologies";
import Contact from "@/components/contact";
import WhatIDo from "@/components/whatIDo";
import CurrentFocus from "@/components/currentFocus";
import ExploreMore from "@/components/exploreMore";
import Footer from "@/components/footer";
import ClientLayout from "@/components/clientLayout";
import Socials from "@/components/socials";
import SpotifySection from "@/components/spotify";

export default function Home() {
  return (
    <ClientLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Vidhyarth Patel",
            url: "https://vidhyarth.me",
            sameAs: [
              "https://github.com/VidhyarthPatel",
              "https://www.linkedin.com/in/vidhyarth-patel",
              "https://twitter.com/vidhyarth",
            ],
            jobTitle: "Full Stack Developer",
            worksFor: {
              "@type": "Organization",
              name: "Freelance",
            },
            description: "Full Stack Web Developer specializing in React, Next.js, and modern web technologies.",
          }),
        }}
      />
      <div className="max-w-5xl mx-auto px-6">
        <Hero />
        <WhatIDo />
        <Technologies />
        <Socials />
        <SpotifySection />
        <ExperienceSection />
        <CurrentFocus />
        <Projects />
        <ExploreMore />
        <Contact />
      </div>
      <Footer />
    </ClientLayout>
  );
}
