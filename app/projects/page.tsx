import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { AiFillCode } from "react-icons/ai";
import Image from "next/image";

export default function Projects({ wide = false }: { readonly wide?: boolean }) {
    return (
        <section className="flex flex-col">
            <div className="relative py-30 bg-[#000f2b] overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <Image src="/../portrait/projects.jpg"
                        alt="Projects Hero Section"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
                <div className="container-content relative z-10 text-center text-white">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-8 py-8 rounded-full text-2xl font-semibold mb-5 tracking-wide uppercase">
                        <span>PROJECTS</span>
                    </div>
                </div>
            </div>
            <div className="mt-15">
                <div className="projects-grid">
                    <div className="singleProject">
                            <div key={1}
                                className="singleProject"
                                style={{
                                    backgroundColor: "whitesmoke",
                                    border: "1px solid",
                                }}
                            >
                                        <div className="projectContent">
                                            <Card className={cn("max-w-sm", wide && "max-w-xl")}>
                                                <CardHeader>
                                                    <CardTitle className="text-center font-semibold">Uni Textbook Marketplace</CardTitle>
                                                </CardHeader>
                                                <Image src="/../project-img/utm.png" 
                                                    alt="Uni-Textbook" 
                                                    title="Uni Textbook Markeplace"
                                                    className="items-center rounded-md pl-5 pr-5"
                                                    width={350}
                                                    height={350}
                                                />
                                            </Card>
                                            <div className="project--showcaseBtn">
                                                <CardContent>
                                                    <a href={"https://github.com/COS301-SE-2026/Uni-Textbook-Marketplace"}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className={"iconBtn"}
                                                        aria-labelledby={`code`}
                                                    >
                                                        <AiFillCode id={`code`}
                                                            className={"icon"}
                                                            aria-label="Code"
                                                        />
                                                    </a>
                                                </CardContent>
                                            </div>
                                        </div>
                                        <h6>
                                            <p className="project--desc"
                                                style={{
                                                    background: "lightgrey",
                                                    color: "darkgrey",
                                                    fontWeight: 600,
                                                }}
                                            >
                                                a web marketplace where verified-university students buy & sell second-hand 
                                                textbooks, with module-aware browsing, AI-assisted listing creation and in-app messaging.
                                            </p>
                                        </h6>
                                        <div className="project--lang"
                                            style={{
                                                background: "lightgrey",
                                                color: "darkblue",
                                                fontWeight: 600,
                                            }}
                                        >
                                            TypeScript, NextJS, Nest.js, PostgresSQL
                                        </div>
                                    </div>
                    </div>
                    <div className="singleProject">       
                                    <div key={1}
                                        className="singleProject"
                                        style={{
                                            backgroundColor: "whitesmoke",
                                            border: "1px solid",
                                        }}
                                    >
                                        <div className="projectContent">
                                            <Card className={cn("max-w-sm", wide && "max-w-xl")}>
                                                <CardHeader>
                                                    <CardTitle className="text-center font-semibold">Personal Portfolio</CardTitle>
                                                </CardHeader>
                                                <Image src="/../project-img/pp.png" 
                                                    alt="Personal-Portfolio" 
                                                    title="Personal Portfolio"
                                                    className="items-center rounded-md pl-5 pr-5"
                                                    width={350}
                                                    height={350}
                                                />
                                            </Card>
                                            <div className="project--showcaseBtn">
                                                <CardContent>
                                                    <a href={"https://github.com/tl21thebe/Personal-Portfolio"}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className={"iconBtn"}
                                                        aria-labelledby={`code`}
                                                    >
                                                        <AiFillCode id={`code`}
                                                            className={"icon"}
                                                            aria-label="Code"
                                                        />
                                                    </a>
                                                </CardContent>
                                            </div>
                                        </div>
                                        <h6>
                                            <p className="project--desc"
                                                style={{
                                                    background: "lightgrey",
                                                    color: "darkgrey",
                                                    fontWeight: 600,
                                                }}
                                            >
                                                Welcome to my personal portfolio. Explore my
                                                work, skills, and achievements in a concise
                                                and visually appealing format. Get a glimpse
                                                of my expertise and creativity.
                                            </p>
                                        </h6>
                                        <div className="project--lang"
                                            style={{
                                                background: "lightgrey",
                                                color: "4888FF",
                                                fontWeight: 600,
                                            }}
                                        >
                                            TypeScript, CSS, JavaScript
                                        </div>
                                    </div>
                    </div>
                </div>
            </div>
        </section>
    )
}