import React from "react";

const About: React.FC = () => {
    return (
        <section className="flex flex-col mb-25">
            <div className="flex flex-col flex-1 items-start mt-25 pl-20 justify-center bg-zinc-50 font-montserrat">
                    <h1 className="max-w-xs text-6xl font-semibold leading-10 tracking-tight text-black">
                        About Me.
                    </h1>
            </div>
            <div className="flex flex-col flex-1 items-end pl-100 pr-20 mt-15">
                <h2 className="text-3xl font-semibold text-[#4a464e]">Final-year BSc Computer Science student at the University of Pretoria, graduating in 2027 and seeking
                    graduate and junior roles in software development, DevOps, testing, data and IT support. 
                </h2>
            </div>
        </section>
    )
}

export default About;