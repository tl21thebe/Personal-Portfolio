"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import dynamic from "next/dynamic";
import { AiOutlineDownload } from "react-icons/ai";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

const PdfViewer = dynamic(() => import("@/components/PdfViewer"), {
    ssr: false,
    loading: () => <p className="py-4 text-center">Loading CV...</p>,
});

const cvLink = "/asset/Tiego_Mokwena_CV.pdf";

function CV() {
    const [width, setWidth] = useState(() =>
        typeof window === "undefined" ? 1200 : window.innerWidth
    );

    useEffect(() => {
        const handleResize = () => setWidth(window.innerWidth);

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <section className="flex flex-col">
            <div className="relative py-20 bg-[#000f2b] overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <Image 
                        src="/portrait/cv.jpg"
                        alt="CV Hero Section"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
                <div className="container-content relative z-10 text-center text-white">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-8 py-8 rounded-full text-2xl font-semibold mb-5 tracking-wide uppercase">
                        <span>CURRICULUM VITAE</span>
                    </div>
                </div>
            </div>
            <div className="certificate-section">
                <div className="resume flex justify-center">
                    <PdfViewer file={cvLink} scale={width > 786 ? 1.6 : 0.4} />
                </div>
                <div className="flex justify-center">
                    <Button
                        variant="default"
                        onClick={() => window.open(cvLink, "_blank", "noopener,noreferrer")}
                    >
                        <AiOutlineDownload />
                        &nbsp;Download CV
                    </Button>
                </div>
            </div>
        </section>
    );
}

export default CV;