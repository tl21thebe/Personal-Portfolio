import React from "react";
import Image from "next/image";

const About: React.FC = () => {
    return (
        <section className="flex flex-col mb-25">
            <div className="flex flex-col flex-1 items-start mt-25 pl-20 justify-center bg-zinc-50 font-montserrat">
                    <h1 className="max-w-xs text-6xl font-semibold leading-10 tracking-tight text-black">
                        About Me.
                    </h1>
            </div>
            <div className="flex flex-col flex-1 items-end pl-100 pr-20 mt-15 mb-10">
                <h2 className="text-3xl font-semibold text-[#4a464e]">Final-year BSc Computer Science student at the University of Pretoria, graduating in 2027 and seeking
                    graduate and junior roles in software development, DevOps, testing, data and IT support. 
                </h2>
            </div>
            <div className="flex flex-col sm:flex-row-reverse gap-50 flex-1 items-end justify-center bg-zinc-50">
                <div className="flex flex-col sm:items-center pr-20">
                    <Image 
                        src="/portrait/Tiego-Mokwena.jpeg"
                        alt="Man Coding"
                        width={800}
                        height={800}
                        className="rounded-md"
                        />
                </div>
                <div className="flex flex-col items-center gap-2 pl-20 pr-60 text-center sm:items-start sm:text-left">
                    <h3 className="text-lg font-semibold text-[#4a464e]">
                         I build full
                        stack web applications with TypeScript, NestJS, React and PostgreSQL, and I have led a team as project
                        manager and Scrum Master through a complete Agile software engineering project, from requirements
                        to delivery, including CI/CD, cloud deployment and unit and end-to-end testing. I moved from Biological 
                        Sciences into Computer Science to apply software to health, biology and data-driven problems.
                    </h3>
                </div>
            </div>
        </section>
    )
}

export default About;