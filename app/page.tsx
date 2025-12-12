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
