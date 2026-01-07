"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light";

interface ThemeContextType {
    theme: Theme;
    toggleTheme: (e?: React.MouseEvent) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<Theme>(() => {
        if (typeof window !== "undefined") {
            const saved = localStorage.getItem("theme") as Theme | null;
            return saved ?? "dark";
        }
        return "dark";
    });

    useEffect(() => {
        document.documentElement.classList.remove("dark", "light");
        document.documentElement.classList.add(theme);
        try {
            localStorage.setItem("theme", theme);
        } catch {
            /* ignore */
        }
    }, [theme]);

    const toggleTheme = async (e?: React.MouseEvent) => {
        const newTheme = theme === "dark" ? "light" : "dark";

        // View Transitions API check
        if (!document.startViewTransition || !e) {
            setTheme(newTheme);
            return;
        }

        const x = e.clientX;
        const y = e.clientY;

        const endRadius = Math.hypot(
            Math.max(x, innerWidth - x),
            Math.max(y, innerHeight - y)
        );

        // View Transitions API might not be in all TS definitions yet, but if it compiles, we don't need ignore
        const transition = document.startViewTransition(() => {
            setTheme(newTheme);
        });

        await transition.ready;

        const clipPath = [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
        ];

        document.documentElement.animate(
            {
                clipPath: clipPath,
            },
            {
                duration: 500,
                easing: "ease-in-out",
                pseudoElement: "::view-transition-new(root)",
            }
        );

        document.documentElement.animate(
            {
                filter: ["blur(0px)", "blur(8px)"],
            },
            {
                duration: 500,
                easing: "ease-in-out",
                pseudoElement: "::view-transition-old(root)",
            }
        );
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

/**
 * Debug version of useTheme — logs helpful info instead of only throwing.
 * Replace with original once issue is fixed.
 */
export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        // Helpful debug message + stack
        const err = new Error("useTheme called without ThemeProvider");
        // Print immediate console help
        console.error(
            "%cuseTheme must be used within a ThemeProvider — debugging info:",
            "color: orange; font-weight: bold;"
        );
        console.error("Ensure that <ThemeProvider> is wrapping this component (in app/layout.tsx).");
        console.error("Current imports resolved from:");
        // show call stack (best-effort)
        console.error(err.stack);
        // To avoid crashing the app during debugging, return a safe fallback
        const fallback: ThemeContextType = {
            theme: typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark",
            toggleTheme: () => {
                console.warn("toggleTheme called while ThemeProvider missing — no-op in fallback.");
            },
        };
        return fallback;
    }
    return context;
}
