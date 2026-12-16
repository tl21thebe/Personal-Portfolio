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
            <div className="relative py-30 bg-[#000f2b] overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <Image src="/../portrait/education.jpg"
                    alt="Education Hero Section"
                    fill
                    className="object-cover"
                    priority
                    />
                </div>
                <div className="container-content relative z-10 text-center text-white">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-8 py-8 rounded-full text-2xl font-semibold mb-5 tracking-wide uppercase">
                        <span>EDUCATION</span>
                    </div>
                </div>
            </div>
            <div className="mx-auto grid w-full max-w-10xl grid-cols-1 gap-8 p-8 sm:grid-cols-1 lg:grid-cols-2">
                {educations.map((education) => (
                    <a 
                        key={education.src}
                        href={education.src}
                        target="_blank"
                        rel="nonreferrer"
                        className="block"
                    >
                        <Card className="flex h-85 flex-col overflow-hidden transition hover:-translate-y-2 hover:shadow-lg">
                            <div className="relative h-1/2 w-full shrink-0">
                                <Image src={education.src}
                                    alt={`Preview of ${education.title} qualification`}
                                    fill
                                    sizes="(max-width: 820px) 150vw, (max-width: 1082px) 100vw, 66vw"
                                    className="object-cover"
                                />
                            </div>
                            <CardHeader className="flex h-2 items-center justify-center p-8">
                                <CardTitle className="text-center mt-15 text-xl font-bold">{education.title}</CardTitle>
                            </CardHeader>
                        </Card>
                    </a>
                ))}
            </div>
        </section>
    )
}