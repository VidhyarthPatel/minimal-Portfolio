"use client";

import Navbar from "./navbar";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    // This ensures the component only renders on client side after ThemeProvider is ready
    return (
        <div className="animate-blur-in">
            <Navbar />
            {children}
        </div>
    );
}
