import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "Vidhyarth Patel Portfolio",
        short_name: "Vidhyarth Patel",
        description: "Full Stack Web Developer Portfolio",
        start_url: "/",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#000000",
        icons: [
            {
                src: "/assets/logo.jpg",
                sizes: "any",
                type: "image/jpeg",
            },
        ],
    };
}
