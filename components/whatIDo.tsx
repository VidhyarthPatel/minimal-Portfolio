"use client";

import React from 'react'
import { motion } from "motion/react"
import { staggerItem } from "@/components/ui/motion-wrapper"

function WhatIDo() {
    const activities = [
        {
            text: "Develop ",
            highlight: "full-stack applications",
            rest: " using ",
            links: ["React", "Node.js", "Python"]
        },
        {
            text: "Build ",
            highlight: "Android applications",
            rest: " with ",
            links: ["Flutter"]
        },
        {
            text: "Build and deploy ",
            highlight: "machine learning models",
            rest: " with ",
            links: ["TensorFlow", "PyTorch"]
        },
        {
            text: "Write ",
            highlight: "efficient backend systems",
            rest: " in ",
            links: ["Golang", "NestJS", "Python"]
        },
        {
            text: "Implement security best practices and conduct penetration testing",
            highlight: "",
            rest: "",
            links: []
        }
    ]

    return (
        <section id="what-i-do" className="py-12">
            <div className="flex items-end justify-between mb-6">
                <h2 className="text-2xl font-bold tracking-wide">WHAT I DO</h2>
                <span className="text-xs font-mono text-muted-foreground mb-1">/// SECTION: 01</span>
            </div>

            <motion.ul
                className="space-y-3"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                    hidden: { opacity: 0 },
                    visible: {
                        opacity: 1,
                        transition: {
                            staggerChildren: 0.1
                        }
                    }
                }}
            >
                {activities.map((activity, idx) => (
                    <motion.li
                        key={idx}
                        className="flex items-start gap-2"
                        variants={staggerItem}
                    >
                        <span className="text-foreground mt-1">•</span>
                        <span className="text-foreground">
                            {activity.text}
                            {activity.highlight && <strong>{activity.highlight}</strong>}
                            {activity.rest}
                            {activity.links.map((link, i) => (
                                <React.Fragment key={link}>
                                    <em className="text-primary">{link}</em>
                                    {i < activity.links.length - 2 && ", "}
                                    {i === activity.links.length - 2 && " and "}
                                </React.Fragment>
                            ))}
                        </span>
                    </motion.li>
                ))}
            </motion.ul>
        </section>
    )
}

export default WhatIDo
