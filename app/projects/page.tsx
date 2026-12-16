import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AiFillCode } from "react-icons/ai";
import Image from "next/image";

const projects = [
    {
        title: "Uni Textbook Marketplace",
        image: "/project-img/utm.png",
        imageAlt: "Uni Textbook Marketplace",
        description: "A web marketplace where verified-university students buy and sell second-hand textbooks, with module-aware browsing, AI-assisted listing creation and in-app messaging.",
        technologies: "TypeScript, Next.js, NestJS, PostgreSQL",
        repository: "https://github.com/COS301-SE-2026/Uni-Textbook-Marketplace",
    },
    {
        title: "Personal Portfolio",
        image: "/project-img/pp.png",
        imageAlt: "Personal Portfolio",
        description: "Explore my work, skills, and achievements in a concise and visually appealing format.",
        technologies: "TypeScript, CSS, JavaScript",
        repository: "https://github.com/tl21thebe/Personal-Portfolio",
    },
];

export default function Projects() {
    return (
        <section className="flex flex-col">
            <div className="relative overflow-hidden bg-[#000f2b] py-16 sm:py-24">
                <div className="absolute inset-0 opacity-20">
                    <Image src="/portrait/projects.jpg"
                        alt="Projects Hero Section"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
                <div className="relative z-10 px-4 text-center text-white">
                    <h1 className="inline-flex items-center rounded-full bg-white/10 px-6 py-5 text-2xl font-semibold tracking-wide uppercase backdrop-blur-sm sm:px-8 sm:py-8 sm:text-3xl">
                        Projects
                    </h1>
                </div>
            </div>
            <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 px-4 py-10 sm:px-8 sm:py-16 lg:grid-cols-2">
                {projects.map((project) => (
                    <Card key={project.title} className="h-full">
                        <CardHeader>
                            <CardTitle className="text-center text-lg font-semibold sm:text-xl">
                                {project.title}
                            </CardTitle>
                        </CardHeader>
                        <div className="relative mx-4 aspect-video overflow-hidden rounded-md bg-slate-100 sm:mx-6">
                            <Image
                                src={project.image}
                                alt={project.imageAlt}
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                                className="object-cover"
                            />
                        </div>
                        <CardContent className="flex flex-1 flex-col gap-4 pt-4">
                            <p className="leading-relaxed text-muted-foreground">{project.description}</p>
                            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                                <p className="min-w-0 flex-1 text-sm font-medium">{project.technologies}</p>
                                <a
                                    href={project.repository}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`View ${project.title} source code on GitHub`}
                                    className="iconBtn shrink-0"
                                >
                                    <AiFillCode aria-hidden="true" className="icon" />
                                </a>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    );
}