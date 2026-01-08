"use client";

import React from "react";
import { FadeIn } from "@/components/ui/motion-wrapper";
import { Download } from "lucide-react";
import ClientLayout from "@/components/clientLayout";
import dynamic from "next/dynamic";

const PdfViewer = dynamic(() => import("@/components/pdf-viewer"), {
    ssr: false,
    loading: () => (
        <div className="w-full h-[600px] flex items-center justify-center bg-secondary/20 animate-pulse rounded-sm">
            <span className="text-muted-foreground font-mono text-sm">LOADING_VIEWER...</span>
        </div>
    ),
});

export default function ResumePage() {
    return (
        <ClientLayout>
            <main className="min-h-screen pt-12 pb-12 px-6">
                <div className="max-w-5xl mx-auto space-y-8">

                    {/* Header */}
                    <FadeIn>
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                            <div>
                                <h1 className="text-3xl md:text-4xl font-bold tracking-tight">RESUME</h1>
                            </div>

                            <a
                                href="/assets/resume.pdf"
                                download="Vidhyarth_Patel_Resume.pdf"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-sm font-medium hover:bg-primary/90 transition-colors group"
                            >
                                <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                                Download PDF
                            </a>
                        </div>
                    </FadeIn>

                    {/* PDF Preview */}
                    <FadeIn delay={0.2} className="w-full bg-secondary/20 rounded-sm overflow-hidden p-4 md:p-8 flex justify-center">
                        <PdfViewer file="/assets/resume.pdf" />
                    </FadeIn>

                </div>
            </main>
        </ClientLayout>
    );
}
