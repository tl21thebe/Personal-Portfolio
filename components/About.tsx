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
        
        <section className="mb-16 flex flex-col sm:mb-24">
            <div className="flex flex-col items-start justify-center bg-zinc-50 px-4 pt-16 font-montserrat sm:px-8 sm:pt-24 lg:px-16">
                <ScrollAnimation delay={550}>
                    <h1 className="text-4xl font-semibold leading-tight tracking-tight text-black sm:text-5xl">
                        About Me.
                    </h1>
                </ScrollAnimation>
            </div>
            <div className="mx-auto mt-8 mb-8 w-full max-w-5xl px-4 sm:mt-12 sm:px-8 lg:px-12">
                <ScrollAnimation delay={650}>
                    <h2 className="text-xl font-semibold leading-relaxed text-[#4a464e] sm:text-2xl lg:text-3xl">Final-year BSc Computer Science student at the University of Pretoria, graduating in 2027 and seeking
                        graduate and junior roles in software development, DevOps, testing, data and IT support. 
                    </h2>
                </ScrollAnimation>
            </div>
            <ScrollAnimation delay={850}>
                <div className="flex flex-col items-center gap-8 bg-zinc-50 px-4 sm:flex-row-reverse sm:px-8 lg:px-16">
                    <div className="relative h-64 w-full overflow-hidden rounded-2xl bg-slate-100 shadow-xl sm:h-80 sm:flex-[1.2] lg:h-[350px]">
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
                        <h3 className="text-base font-semibold leading-relaxed text-[#4a464e] sm:text-lg">
                            I build full
                            stack web applications with TypeScript, NestJS, React and PostgreSQL, and I have led a team as project
                            manager and Scrum Master through a complete Agile software engineering project, from requirements
                            to delivery, including CI/CD, cloud deployment and unit and end-to-end testing. I moved from Biological 
                            Sciences into Computer Science to apply software to health, biology and data-driven problems.
                        </h3>
                    </div>
                </div>
            </ScrollAnimation>
            <div className="border-b border-border bg-background py-12 sm:py-16 md:py-24">
                <ScrollAnimation delay={650}>
                    <div className="mb-10 px-4 text-center sm:mb-16">
                        <span className="text-3xl font-bold tracking-wider text-[#4888FF] sm:text-4xl">
                            My Journey
                        </span>
                    </div>
                </ScrollAnimation>
                <div id="timeline" className="relative grid grid-cols-1 gap-10 px-4 sm:px-8 md:grid-cols-2 lg:grid-cols-4 lg:px-12">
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