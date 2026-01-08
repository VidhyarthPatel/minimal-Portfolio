"use client";

import { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// Set worker source
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface PdfViewerProps {
    file: string;
}

export default function PdfViewer({ file }: PdfViewerProps) {
    const [numPages, setNumPages] = useState<number>(0);
    const [containerWidth, setContainerWidth] = useState<number>(0);

    function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
        setNumPages(numPages);
    }

    return (
        <div
            className="flex flex-col items-center w-full"
            ref={(el) => {
                if (el) {
                    setContainerWidth(el.clientWidth);
                    const observer = new ResizeObserver(() => {
                        setContainerWidth(el.clientWidth);
                    });
                    observer.observe(el);
                    return () => observer.disconnect();
                }
            }}
        >
            <Document
                file={file}
                onLoadSuccess={onDocumentLoadSuccess}
                className="w-full flex flex-col items-center gap-4"
                loading={
                    <div className="w-full h-[600px] flex items-center justify-center bg-secondary/20 animate-pulse rounded-sm">
                        <span className="text-muted-foreground font-mono text-sm">LOADING_DOCUMENT...</span>
                    </div>
                }
            >
                {Array.from(new Array(numPages), (el, index) => (
                    <div key={`page_${index + 1}`} className="w-full max-w-3xl shadow-lg">
                        <Page
                            pageNumber={index + 1}
                            renderTextLayer={false}
                            renderAnnotationLayer={false}
                            className="w-full h-auto"
                            width={containerWidth ? Math.min(containerWidth, 800) : undefined}
                        />
                    </div>
                ))}
            </Document>
        </div>
    );
}
