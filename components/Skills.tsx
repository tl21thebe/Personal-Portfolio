import React from "react";
import Skill from './Skill';
import ScrollAnimation from "./ScrollAnimation";

const Skills: React.FC = () => {
    return (
        <section className="flex flex-col mb-25">
            <div className="flex flex-col flex-1 items-start mt-5 pl-20 justify-center bg-zinc font-montserrat">
                <ScrollAnimation delay={650}>
                    <h1 className="max-w-xl text-6xl font-semibold leading-10 tracking-tight text-black">
                        My Technical Skills.
                    </h1>
                </ScrollAnimation>
            </div>
            <div className="skills">
                <div className="py-16 md:py-24 text-center border-b border-border">
                    <ScrollAnimation delay={750}>
                        <span className="text-[#4888FF] font-bold text-4xl tracking-wider">
                            I have experience with these technologies
                        </span>
                    </ScrollAnimation>
                    <ScrollAnimation delay={950}>
                        <div className="skillsGrid">
                            <Skill src="" alt="" title="" />
                        </div>
                    </ScrollAnimation>
                </div>
            </div>
        </section>
    )
}

export default Skills;