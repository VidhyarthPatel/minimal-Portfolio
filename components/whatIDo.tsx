"use client";

import React from 'react';
import { motion } from "framer-motion"; // Note: standard import is usually "framer-motion"
import { staggerItem } from "@/components/ui/motion-wrapper";

// 1. Move data outside the component to prevent re-renders
const ACTIVITIES = [
    {
        prefix: "Build",
        highlight: "production-ready web applications",
        suffix: "using",
        tech: ["Next.js", "TypeScript", "Tailwind CSS"]
    },
    {
        prefix: "Develop",
        highlight: "scalable backend systems",
        suffix: "with",
        tech: ["Node.js", "Express", "Prisma"]
    },
    {
        prefix: "Create",
        highlight: "real-time communication platforms",
        suffix: "using",
        tech: ["WebSocket", "WebRTC"]
    },
    {
        prefix: "Design",
        highlight: "AI-powered applications",
        suffix: "with",
        tech: ["LangChain", "RAG", "Pinecone"]
    },
    // {
    //     prefix: "Deploy",
    //     highlight: "high-performance web products",
    //     suffix: "on",
    //     tech: ["Vercel", "Docker"]
    // }
];


function WhatIDo() {
    // 2. Internationalization API for clean list formatting (e.g., "A, B, and C")
    const formatter = new Intl.ListFormat('en', { style: 'long', type: 'conjunction' });

    return (
        <section id="what-i-do" className="py-12" aria-labelledby="section-title">
            <div className="flex items-end justify-between mb-6">
                <h2 id="section-title" className="text-2xl font-bold tracking-wide">WHAT I DO</h2>
                <span className="text-xs font-mono text-muted-foreground mb-1" aria-hidden="true">
                    {"/// SECTION: 01"}
                </span>
            </div>

            <motion.ul
                className="space-y-4" // Increased spacing slightly for readability
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                    visible: { transition: { staggerChildren: 0.1 } }
                }}
            >
                {ACTIVITIES.map((activity, idx) => (
                    <motion.li
                        key={idx}
                        className="flex items-start gap-3 group" // Added group for hover effects
                        variants={staggerItem}
                    >
                        {/* 3. Better bullet point styling */}
                        <span className="text-primary font-bold mt-1 select-none">•</span>

                        <p className="text-foreground leading-relaxed">
                            {activity.prefix}{" "}
                            <strong className="font-semibold text-foreground">
                                {activity.highlight}
                            </strong>
                            {" "}{activity.suffix}{" "}
                            {activity.tech.length > 0 && (
                                <span className="text-primary/90 italic">
                                    {formatter.format(activity.tech)}
                                </span>
                            )}
                        </p>
                    </motion.li>
                ))}
            </motion.ul>
        </section>
    );
}

export default WhatIDo; 