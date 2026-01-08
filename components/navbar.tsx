"use client";

import React from 'react'
import Link from 'next/link'
import { useTheme } from './themeProvider'

function Navbar() {
    const { toggleTheme } = useTheme();

    const navLinks = [
        { name: 'Blog', href: '/#blog' },
        { name: 'Resume', href: '/resume' },
    ]

    return (
        <nav className="sticky top-0 z-50 bg-background border-b border-border">
            <div className="max-w-5xl mx-auto px-4 md:px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Left Side: Home */}
                    <Link
                        href="/"
                        className="text-sm hover:text-primary transition-colors font-mono text-primary bg-primary/10 px-3 py-1"
                    >
                        ~home
                    </Link>

                    {/* Right Side: Links & Theme */}
                    <div className="flex items-center gap-2 md:gap-8">
                        {navLinks.map((link) => (
                            <React.Fragment key={link.name}>
                                <span className="text-muted-foreground">/</span>
                                <Link
                                    href={link.href}
                                    className="text-sm hover:text-primary transition-colors"
                                >
                                    {link.name}
                                </Link>
                            </React.Fragment>
                        ))}
                        <span className="text-muted-foreground">/</span>
                        <button
                            onClick={(e) => toggleTheme(e)}
                            className="text-sm hover:text-primary transition-colors px-3 py-1 border border-border hover:border-primary"
                            aria-label="Toggle theme"
                        >
                            themes
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
