import React from "react";

const About: React.FC = () => {
    return (
        <div className="flex flex-col items-start pl-20 gap-50 mt-25 flex-1 justify-center bg-zinc-50 font-montserrat">
            <div className="flex flex-col items-center sm:text-left">
                <h1 className="max-w-xs text-6xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
                    About Me.
                </h1>
            </div>

        </div>
    )
}

export default About;