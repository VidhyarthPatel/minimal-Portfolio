"use client";

import React from 'react'
import { Github, Linkedin, Instagram, Twitter } from 'lucide-react'
import { motion } from "motion/react"

function Socials() {
    const socialLinks = [
        { name: 'GITHUB', icon: Github, url: 'https://github.com/vidhyarth' },
        { name: 'LINKEDIN', icon: Linkedin, url: 'https://linkedin.com/in/vidhyarthpatel' },
        { name: 'INSTAGRAM', icon: Instagram, url: 'https://instagram.com/vidhyarthpatel' },
        { name: 'TWITTER', icon: Twitter, url: 'https://twitter.com/vidhyarthpatel' },
    ]

    return (
        <section className="py-12">
            <div className="flex items-end justify-between mb-6">
                <h2 className="text-2xl font-bold tracking-wide">SOCIALS</h2>
                <span className="text-xs font-mono text-muted-foreground mb-1">/// SECTION: 03</span>
            </div>

            <motion.div
                className="grid grid-cols-2 md:grid-cols-4 gap-4"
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
                {socialLinks.map((link) => (
                    <motion.a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        className="group flex items-center justify-between p-4 bg-secondary border border-border hover:border-primary transition-all"
                    >
                        <div className="flex items-center gap-3">
                            <link.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                            <span className="text-sm font-mono font-medium">{link.name}</span>
                        </div>
                        <span className="text-xs text-muted-foreground group-hover:text-primary transition-colors opacity-0 group-hover:opacity-100">↗</span>
                    </motion.a>
                ))}
            </motion.div>
        </section>
    )
}

export default Socials
