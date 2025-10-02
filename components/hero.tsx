import Image from "next/image";
import Logo from "@/public/assets/logo.jpg";
import { Button } from "./ui/button";
import { Contact, FileTextIcon } from "lucide-react";
import AnimatedHand from "../components/animatedHand";

export default function Hero() {
  return (
    <div className="mx-auto pt-[5vw]">
      <div className="flex items-center">
        <Image
          src={Logo}
          alt="Hero Image"
          width={0}
          height={0}
          className="w-[9vw] h-[9vw] object-contain rounded-full border-[0.5vw] border-black"
        />
        <div>
          <h1 className="text-[1.6vw] font-bold ml-[2vw] leading-tight">
            Hi, <AnimatedHand /> I'm Vidhyarth —{" "}
            <span className="text-gray-400">Full Stack web developer.</span>
          </h1>
        </div>
      </div>

      <h3 className="text-[1vw] leading-[1.2vw] mt-[1vw] max-w-[60vw]">
        Developing full-stack web apps with React, Next.js, TypeScript, TailwindCSS, Node.js, Express.js, PostgreSQL and MongoDB
      </h3>

      <div className="flex flex-wrap gap-[1vw] mt-[1vw]">
        <Button variant={"secondary"} className="cursor-pointer">
          <FileTextIcon className="w-[1.2vw] h-[1.2vw] mr-[0.5vw]" /> Resume
        </Button>
        <Button className="cursor-pointer">
          <Contact className="w-[1.2vw] h-[1.2vw] mr-[0.5vw]" /> Contact Me
        </Button>
      </div>
    </div>
  );
}
