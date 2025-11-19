import React from 'react'

function Footer() {
    return (
        <footer className="border-t border-border mt-12 py-6">
            <div className="max-w-5xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
                <p>© 2025 Vidhyarth&apos;s Portfolio</p>

                <div className="flex items-center gap-4">
                    <a
                        href="https://github.com/vidhyarth/portfolio"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-primary transition-colors"
                    >
                        Built with Markdown
                    </a>
                    <span>•</span>
                    <a
                        href="https://github.com/vidhyarth/portfolio"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-primary transition-colors"
                    >
                        View Source
                    </a>
                </div>
            </div>
        </footer>
    )
}

export default Footer
