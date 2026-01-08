import { Metadata } from "next";
import BlogPostContent from "./blog-post-content";
import { blogPosts } from "@/lib/blog-data";

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = blogPosts.find((p) => p.slug === slug);

    if (!post) {
        return {
            title: "Post Not Found",
        };
    }

    return {
        title: `${post.title} | Vidhyarth Patel`,
        description: post.excerpt,
        openGraph: {
            title: post.title,
            description: post.excerpt,
            type: "article",
            publishedTime: post.date,
            url: `https://vidhyarth.dev/blog/${post.slug}`,
            authors: ["Vidhyarth Patel"],
        },
        twitter: {
            card: "summary_large_image",
            title: post.title,
            description: post.excerpt,
        },
    };
}

export default async function Page({ params }: Props) {
    return <BlogPostContent params={params} />;
}
