import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

const certificates = [
    {
        title: "Ready-For-Work: Career Planning",
        src: "/certificates-img/RFW-1.png"
    },
    {
        title: "Ready-For-Work: Power Skills",
        src: "/certificates-img/RFW-2.png"
    },
    {
        title: "Ready-For-Work: Job Preparation",
        src: "/certificates-img/RFW-3.png"
    },
    {
        title: "Ready-For-Work: My Career",
        src: "/certificates-img/RFW-4.png"
    },
    {
        title: "Ready-For-Work: Specialised",
        src: "/certificates-img/RFW-5.png"
    },
    {
        title: "Introduction to Artificial Intelligence (AI)",
        src: "/certificates-img/Intro-AI.png"
    },
    {
        title: "AI Foundations: Machine Learning",
        src: "/certificates-img/ML.png"
    },
    {
        title: "Final-Year Mentorship Programme",
        src: "/certificates-img/Mentorship-Programme.png"
    }
]

export default function Certificates() {
    return (
        <section className="flex flex-col">
            <div className="relative py-30 bg-[#000f2b] overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <Image src="/../portrait/certification.jpg"
                        alt="Certificates Hero Section"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
                <div className="container-content relative z-10 text-center text-white">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-8 py-8 rounded-full text-2xl font-semibold mb-5 tracking-wide uppercase">
                        <span>CERTIFICATES</span>
                    </div>
                </div>
            </div>
            <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3">
                {certificates.map((certificate) => (
                    <a key={certificate.src}
                        href={certificate.src}
                        target="_blank"
                        rel="noreferrer"
                        className="block"
                    >
                        <Card className="flex h-72 flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
                            <div className="relative h-1/2 w-full shrink-0">
                                <Image src={certificate.src}
                                    alt={`Preview of ${certificate.title} certificate`}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    className="object-cover"
                                />
                            </div>
                            <CardHeader className="flex h-1/2 items-center justify-center p-4">
                                <CardTitle className="text-center">{certificate.title}</CardTitle>
                            </CardHeader>
                        </Card>
                    </a>
                ))}
            </div>
        </section>
    )
}