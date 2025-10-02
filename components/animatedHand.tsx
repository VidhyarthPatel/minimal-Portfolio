"use client";

import { motion } from "framer-motion";

export default function AnimatedHand() {
  return (
    <motion.span
      whileHover={{ rotate: [0, 20, -20, 20, 0], scale: 1.2 }}
      transition={{ duration: 0.8 }}
      style={{ display: "inline-block" }}
      className="cursor-default"
    >
      👋
    </motion.span>
  );
}
