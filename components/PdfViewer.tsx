"use client";

import { Document, Page, pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url,).toString();

export default function PdfViewer({ 
    file, 
    scale,
}: {
    readonly file: string;
    readonly scale: number;
}) {
    return (
        <Document file={file}>
            <Page pageNumber={1} scale={scale} />
            <Page pageNumber={2} scale={scale} />
        </Document>
    );
}