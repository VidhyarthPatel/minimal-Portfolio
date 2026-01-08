"use client";

import React from "react";
import { FadeIn } from "@/components/ui/motion-wrapper";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import ClientLayout from "@/components/clientLayout";
import { blogPosts } from "@/lib/blog-data";

export default function BlogPage() {
    return (
        <ClientLayout>
            <main className="min-h-screen pt-12 pb-12 px-6">
                <div className="max-w-5xl mx-auto space-y-8">

                    {/* Header */}
                    <FadeIn>
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
                            <div>
                                <h1 className="text-3xl md:text-4xl font-bold tracking-tight">BLOG</h1>
                                <p className="text-muted-foreground mt-2">Thoughts on development, design, and technology.</p>
                            </div>
                        </div>
                    </FadeIn>

                    <div className="grid gap-8">
                        {blogPosts.map((post, index) => (
                            <FadeIn key={post.slug} delay={index * 0.1} className="group">
                                <Link href={`/blog/${post.slug}`} className="block h-full">
                                    <article className="h-full p-6 md:p-8 border border-border bg-secondary/10 hover:bg-secondary/30 transition-colors rounded-sm flex flex-col">
                                        <div className="flex items-center justify-between text-xs text-muted-foreground font-mono mb-4">
                                            <span>{post.date}</span>
                                            <span>{post.readTime}</span>
                                        </div>

                                        <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                                            {post.title}
                                        </h3>

                                        <p className="text-muted-foreground mb-6 leading-relaxed">
                                            {post.excerpt}
                                        </p>

                                        <div className="mt-auto pt-6 border-t border-border/50 flex items-center gap-2 text-sm font-medium text-primary group-hover:underline">
                                            Read Full Article <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                                        </div>
                                    </article>
                                </Link>
                            </FadeIn>
                        ))}
                    </div>

                </div>
            </main>
        </ClientLayout>
    );
}
