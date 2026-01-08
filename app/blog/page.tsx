import { Metadata } from "next";
import BlogList from "./blog-list";

export const metadata: Metadata = {
    title: "Blog | Vidhyarth Patel",
    description: "Thoughts on development, design, and technology.",
    openGraph: {
        title: "Blog | Vidhyarth Patel",
        description: "Thoughts on development, design, and technology.",
        url: "https://vidhyarth.dev/blog",
    },
    twitter: {
        title: "Blog | Vidhyarth Patel",
        description: "Thoughts on development, design, and technology.",
    },
};

export default function Page() {
    return <BlogList />;
}
