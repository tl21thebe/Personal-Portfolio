import React from "react";

const Skills: React.FC = () => {
    return (
        <section className="flex flex-col mb-25">
            <div className="flex flex-col flex-1 items-start mt-5 pl-20 justify-center bg-zinc font-montserrat">
                <h1 className="max-w-xl text-6xl font-semibold leading-10 tracking-tight text-black">
                    My Technical Skills.
                </h1>
            </div>
            <div className="skills">
                <div className="py-16 md:py-24 text-center border-b border-border">
                    <span className="text-[#4888FF] font-bold text-4xl tracking-wider">
                        I have experience with these technologies
                    </span>
                    <div className="skillsGrid">
                        
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Skills;