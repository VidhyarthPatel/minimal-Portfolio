import React from 'react'

function CurrentFocus() {
    const focusAreas = [
        {
            title: "WebRTC",
            description: "Building real-time communication applications"
        },
        {
            title: "Advanced Backend Architecture",
            description: "Scalable system design"
        },
        {
            title: "UI/UX Design Principles",
            description: "Creating engaging and intuitive user interfaces"
        }
    ]

    return (
        <section id="current-focus" className="py-12">
            <div className="flex items-end justify-between mb-6">
                <h2 className="text-2xl font-bold tracking-wide">CURRENT FOCUS</h2>
                <span className="text-xs font-mono text-muted-foreground mb-1">{"/// SECTION: 06"}</span>
            </div>

            <ul className="space-y-3 mb-6">
                {focusAreas.map((area, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                        <span className="text-primary mt-1">▸</span>
                        <span className="text-foreground">
                            <strong>{area.title}</strong>
                            <span className="text-muted-foreground"> {'//'} {area.description}</span>
                        </span>
                    </li>
                ))}
            </ul>

            {/* <div className="border-t border-border pt-6 space-y-4">
                <p className="text-muted-foreground text-sm">
                    Available for full-time opportunities and select freelance projects
                </p>

                <div className="flex items-center gap-2 text-sm">
                    <span className="text-foreground">└─ Currently building →</span>
                    <a
                        href="https://welabs.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                        welabs.in
                    </a>
                </div>
            </div> */}
        </section>
    )
}

export default CurrentFocus
