"use client";

import React from "react";
import { FadeIn } from "@/components/ui/motion-wrapper";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import ClientLayout from "@/components/clientLayout";
import { blogPosts } from "@/lib/blog-data";
import { notFound } from "next/navigation";
import { use } from "react";

export default function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = use(params);
    const post = blogPosts.find((p) => p.slug === resolvedParams.slug);

    if (!post) {
        notFound();
    }

    return (
        <ClientLayout>
            <main className="min-h-screen pt-12 pb-12 px-6">
                <div className="max-w-3xl mx-auto space-y-8">

                    <FadeIn>
                        <Link
                            href="/blog"
                            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 group"
                        >
                            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                            Back to Blog
                        </Link>

                        <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground mb-4">
                            <span>{post.date}</span>
                            <span>{"///"}</span>
                            <span>{post.readTime}</span>
                        </div>

                        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-8 leading-tight">
                            {post.title}
                        </h1>

                        <div className="prose prose-invert prose-lg max-w-none">
                            {post.content}
                        </div>
                    </FadeIn>

                </div>
            </main>
        </ClientLayout>
    );
}
