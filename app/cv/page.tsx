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
            <div className="relative overflow-hidden bg-[#000f2b] py-16 sm:py-20">
                <div className="absolute inset-0 opacity-20">
                    <Image 
                        src="/portrait/cv.jpg"
                        alt="CV Hero Section"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
                <div className="relative z-10 px-4 text-center text-white">
                    <h1 className="inline-flex items-center rounded-full bg-white/10 px-5 py-5 text-xl font-semibold tracking-wide uppercase backdrop-blur-sm sm:px-8 sm:py-8 sm:text-3xl">
                        Curriculum Vitae
                    </h1>
                </div>
            </div>
            <div className="certificate-section">
                <div className="resume flex justify-center">
                    <PdfViewer file={cvLink} scale={Math.min(width / 720, 1.6)} />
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