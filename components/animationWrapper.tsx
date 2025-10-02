// components/AnimatedWrapper.tsx
"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function AnimatedWrapper({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ filter: "blur(20px)", opacity: 0 }}
      animate={{ filter: "blur(0px)", opacity: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
