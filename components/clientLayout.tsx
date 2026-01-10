"use client";

import Navbar from "./navbar";
import Footer from "./footer";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    // This ensures the component only renders on client side after ThemeProvider is ready
    return (
        <div className="animate-blur-in flex flex-col min-h-screen">
            <Navbar />
            <div className="flex-grow">
                {children}
            </div>
            <Footer />
        </div>
    );
}
