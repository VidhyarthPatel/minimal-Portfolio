"use client";

import React from 'react'
import Link from 'next/link'
import { useTheme } from './themeProvider'

function Navbar() {
    const { toggleTheme } = useTheme();

    const navLinks = [
        { name: '~home', href: '#home' },
        { name: 'Achievements', href: '#achievements' },
        { name: 'GitHub Repos', href: '#projects' },
        { name: 'Creative', href: '#creative' },
        { name: 'Blog', href: '#blog' },
        { name: 'Resume', href: '#resume' },
        { name: 'Contact', href: '#contact' },
    ]

    return (
        <nav className="sticky top-0 z-50 bg-background border-b border-border">
            <div className="max-w-6xl mx-auto px-6 py-4">
                <div className="flex items-center justify-center gap-8 flex-wrap">
                    {navLinks.map((link, index) => (
                        <React.Fragment key={link.name}>
                            <Link
                                href={link.href}
                                className={`text-sm hover:text-primary transition-colors ${link.name === '~home' ? 'text-primary bg-primary/10 px-3 py-1' : ''
                                    }`}
                            >
                                {link.name}
                            </Link>
                            {index < navLinks.length - 1 && (
                                <span className="text-muted-foreground">/</span>
                            )}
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
        </nav>
    )
}

export default Navbar
