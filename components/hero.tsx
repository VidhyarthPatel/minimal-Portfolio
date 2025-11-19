"use client";

import Image from "next/image";
import Logo from "@/public/assets/logo.jpg";
import { FadeIn } from "@/components/ui/motion-wrapper";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <div id="home" className="mx-auto pt-16 pb-12 text-center">
      {/* Profile Image */}
      <FadeIn delay={0.2} className="flex justify-center mb-8">
        <Image
          src={Logo}
          alt="Vidhyarth Patel"
          width={180}
          height={180}
          className="rounded-full border-2 border-border"
        />
      </FadeIn>

      {/* Name */}
      <div className="flex flex-col items-center justify-center text-center mb-6">
        <motion.h1
          initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
          animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="text-4xl font-bold tracking-wide mb-2"
        >
          VIDHYARTH PATEL
        </motion.h1>
      </div>

      {/* Title */}
      <FadeIn delay={0.7}>
        <p className="text-muted-foreground text-lg mb-2 text-center">
          SOFTWARE DEVELOPER & AI ENGINEER
        </p>
      </FadeIn>

      <FadeIn delay={0.8}>
        <p className="text-sm text-muted-foreground mb-8 text-center">
          Based in: Pune, India
        </p>
      </FadeIn>

      {/* Description */}
      <FadeIn delay={0.9}>
        <p className="max-w-2xl mx-auto text-center leading-relaxed text-muted-foreground">
          I build scalable software solutions and AI systems that solve real problems.
          Currently working with Python, Golang, and modern web technologies to create
          applications that perform.
        </p>
      </FadeIn>
    </div>
  );
}
