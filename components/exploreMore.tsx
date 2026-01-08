import React from 'react'

function ExploreMore() {
    return (
        <section className="py-12">
            <div className="flex items-end justify-between mb-6">
                <h2 className="text-2xl font-bold tracking-wide">EXPLORE MORE</h2>
                <span className="text-xs font-mono text-muted-foreground mb-1">{"/// SECTION: 08"}</span>
            </div>

            <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm">
                    <span className="text-foreground">┌─ Dive into my →</span>
                    <a
                        href="#creative"
                        className="px-3 py-1 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                        creative()
                    </a>
                </div>

                <div className="flex items-center gap-2 text-sm">
                    <span className="text-foreground">└─ Read my latest →</span>
                    <a
                        href="#blog"
                        className="px-3 py-1 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                        blog.posts
                    </a>
                </div>
            </div>
        </section>
    )
}

export default ExploreMore
