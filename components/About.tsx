import React from "react";
import ScrollAnimation from "@/components/ScrollAnimation";
import { BookOpen, Microscope, Laptop, GraduationCap } from "lucide-react";

const TIMELINE = [

    {
        num: '01',
        icon: <BookOpen className="w-8 h-8 text-[#4888FF]" />,
        title: 'National Senior Certificate',
        desc: 'Completed High School and matriculated with an overall overage of 79%',
    },
    {
        num: '02',
        icon: <Microscope className="w-8 h-8 text-[#4888FF]" />,
        title: 'BSc Biological Science',
        desc: 'Began my first year of university in Biological Sciences, and studied for one year.',
    },
    {
        num: '03',
        icon: <Laptop className="w-8 h-8 text-[#4888FF]" />,
        title: 'BSc Computer Science',
        desc: 'I then transferred to Computer Science where I began building my knowledge of software systems.',
    },
    {
        num: '04',
        icon: <GraduationCap className="w-8 h-8 text-[#4888FF]" />,
        title: 'Graduation',
        desc: 'I am expected to graduate mid-2027 and officially obtain my qualification of BSc Computer Science.'
    },
];

const About: React.FC = () => {
    return (
        
        <section className="flex flex-col mb-25">
            <div className="flex flex-col flex-1 items-start mt-25 pl-20 justify-center bg-zinc-50 font-montserrat">
                <ScrollAnimation delay={550}>
                    <h1 className="max-w-xs text-5xl font-semibold leading-10 tracking-tight text-black">
                        About Me.
                    </h1>
                </ScrollAnimation>
            </div>
            <div className="flex flex-col flex-1 items-end pl-100 pr-20 mt-15 mb-10">
                <ScrollAnimation delay={650}>
                    <h2 className="text-3xl font-semibold text-[#4a464e]">Final-year BSc Computer Science student at the University of Pretoria, graduating in 2027 and seeking
                        graduate and junior roles in software development, DevOps, testing, data and IT support. 
                    </h2>
                </ScrollAnimation>
            </div>
            <ScrollAnimation delay={850}>
                <div className="flex flex-col sm:flex-row-reverse gap-8 pl-20 pr-25 flex-1 items-center bg-zinc-50">
                    <div className="relative w-full sm:flex-[1.2] h-[360px] sm:h-[480px] lg:h-[350px] overflow-hidden rounded-2xl shadow-xl bg-slate-100">
                        <video 
                            src="/portrait/Boy-Coding.mp4"
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="block w-full h-full object-contain"
                        />
                    </div>
                    <div className="flex min-w-0 flex-col items-center gap-2 sm:flex-1 text-center sm:items-start sm:text-left">
                        <h3 className="text-lg font-semibold text-[#4a464e]">
                            I build full
                            stack web applications with TypeScript, NestJS, React and PostgreSQL, and I have led a team as project
                            manager and Scrum Master through a complete Agile software engineering project, from requirements
                            to delivery, including CI/CD, cloud deployment and unit and end-to-end testing. I moved from Biological 
                            Sciences into Computer Science to apply software to health, biology and data-driven problems.
                        </h3>
                    </div>
                </div>
            </ScrollAnimation>
            <div className="py-16 md:py-24 bg-background border-b border-border">
                <ScrollAnimation delay={650}>
                    <div className="text-center mb-12 md:mb-16">
                        <span className="text-[#4888FF] font-bold text-4xl tracking-wider">
                            My Journey
                        </span>
                    </div>
                </ScrollAnimation>
                <div id="timeline" className="grid grid-cols-1 md:grid-cols-4 gap-10 relative pl-40 pr-40">
                    <div className="nx-march hidden md:block absolute top-12 left-[15%] right-[15%]" />
                    {TIMELINE.map((item, idx) => (
                        <ScrollAnimation key={item.num} delay={idx * 500}>
                            <div className="relative flex flex-col items-center text-center px-4">
                                <div className="relative z-15 w-20 h-20 rounded-full bg-muted border border-border flex items-center justify-center mb-5 shadow-sm">
                                    <span className="nx-ring absolute inset-0 rounded-full border-2 border-[#4888FF]"
                                        style={{ '--d': `${idx * 0.6}s` } as React.CSSProperties}
                                        aria-hidden="true"
                                    />
                                    {item.icon}
                                    <span className="absolute -top-2 -right-6 w-10 h-10 rounded-full bg-[#4888FF] text-white text-[10px] font-extrabold flex items-center justify-center border-2 border-background shadow-sm">
                                        {item.num}
                                    </span>
                                </div>
                                <h3 className="text-base font-bold text-foreground mb-2 tracking-tight">
                                    {item.title}
                                </h3>
                                <p className="text-muted-foreground text-lg max-w-[240px] leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>
                        </ScrollAnimation>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default About;