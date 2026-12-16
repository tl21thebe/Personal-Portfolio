import React from "react";
import Skill from './Skill';
import ScrollAnimation from "./ScrollAnimation";

const Skills: React.FC = () => {
    return (
        <section className="mb-16 flex flex-col sm:mb-24">
            <div className="flex flex-col items-start justify-center bg-zinc px-4 pt-5 pb-8 font-montserrat sm:px-8 lg:px-16">
                <ScrollAnimation delay={650}>
                    <h1 className="text-4xl font-semibold leading-tight tracking-tight text-black sm:text-5xl">
                        My Technical Skills.
                    </h1>
                </ScrollAnimation>
            </div>
            <div className="skills">
                <div className="border-b border-border px-4 py-12 text-center sm:px-8 sm:py-16 md:py-24">
                    <ScrollAnimation delay={750}>
                        <span className="text-2xl font-bold tracking-wider text-[#4888FF] sm:text-3xl lg:text-4xl">
                            I have experience with these technologies
                        </span>
                    </ScrollAnimation>
                    <ScrollAnimation delay={950}>
                        <div className="skillsGrid">
                            <Skill src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript Logo" title="JavaScript" width={128} height={128} />
                            <Skill src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" alt="TypeScript Logo" title="TypeScript" width={128} height={128} />
                            <Skill src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" alt="C++ Logo" title="C++" width={128} height={128} />
                            <Skill src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" alt="Java Logo" title="Java" width={128} height={128} />
                            <Skill src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python Logo" title="Python" width={128} height={128} />
                            <Skill src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original-wordmark.svg" alt="HTML5 Logo" title="HTML5" width={128} height={128} />
                            <Skill src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original-wordmark.svg" alt="CSS3 Logo" title="CSS3" width={128} height={128} />
                            <Skill src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" alt="Tailwind CSS Logo" title="Tailwind CSS" width={128} height={128} />
                            <Skill src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original-wordmark.svg" alt="MySQL Logo" title="MySQL" width={128} height={128} />
                            <Skill src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original-wordmark.svg" alt="PostgreSQL Logo" title="PostgreSQL" width={128} height={128} />
                            <Skill src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original-wordmark.svg" alt="Node.js Logo" title="Node.js" width={128} height={128} />
                            <Skill src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original-wordmark.svg" alt="Next.js Logo" title="Next.js" width={128} height={128} />
                            <Skill src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg" alt="NestJS Logo" title="NestJS" width={128} height={128} />
                            <Skill src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original-wordmark.svg" alt="React Logo" title="React" width={128} height={128} />
                            <Skill src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original-wordmark.svg" alt="Git Logo" title="Git" width={128} height={128} />
                            <Skill src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original-wordmark.svg" alt="GitHub Logo" title="GitHub" width={128} height={128} />
                            <Skill src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original-wordmark.svg" alt="Docker Logo" title="Docker" width={128} height={128} />
                            <Skill src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" alt="Microsoft Azure Logo" title="Microsoft Azure" width={128} height={128} />
                            <Skill src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" alt="Linux Logo" title="Linux" width={128} height={128} />
                            <Skill src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" alt="Figma Logo" title="Figma" width={128} height={128} />
                        </div>
                    </ScrollAnimation>
                </div>
            </div>
        </section>
    )
}

export default Skills;