import Image from "next/image";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";

const educations = [
    {
        title: "National Senior Certificate",
        src: "/education-img/Tiego-Mokwena-NSC.jpeg"
    }
]

export default function Education() {
    return (
        <section className="flex flex-col">
            <div className="relative overflow-hidden bg-[#000f2b] py-16 sm:py-24">
                <div className="absolute inset-0 opacity-20">
                    <Image src="/portrait/education.jpg"
                    alt="Education Hero Section"
                    fill
                    className="object-cover"
                    priority
                    />
                </div>
                <div className="relative z-10 px-4 text-center text-white">
                    <h1 className="inline-flex items-center rounded-full bg-white/10 px-6 py-5 text-2xl font-semibold tracking-wide uppercase backdrop-blur-sm sm:px-8 sm:py-8 sm:text-3xl">
                        Education
                    </h1>
                </div>
            </div>
            <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 p-4 sm:gap-8 sm:p-8 lg:grid-cols-2">
                {educations.map((education) => (
                    <a 
                        key={education.src}
                        href={education.src}
                        target="_blank"
                        rel="nonreferrer"
                        className="block"
                    >
                        <Card className="flex h-full min-h-72 flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
                            <div className="relative aspect-video w-full shrink-0">
                                <Image src={education.src}
                                    alt={`Preview of ${education.title} qualification`}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 50vw"
                                    className="object-cover"
                                />
                            </div>
                            <CardHeader className="flex flex-1 items-center justify-center p-6">
                                <CardTitle className="text-center text-xl font-bold">{education.title}</CardTitle>
                            </CardHeader>
                        </Card>
                    </a>
                ))}
            </div>
        </section>
    )
}