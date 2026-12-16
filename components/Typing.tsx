"use client";

import React from "react";
import Typewriter from "typewriter-effect";

export const TypewriterComponent: React.FC = () => {
    return (
        <Typewriter
            options={{
                autoStart: true,
                loop: true,
                strings: [
                    "UI Engineer",
                    "Frontend Developer",
                    "DevOps Engineer",
                    "Backend Developer",
                    "BioTech Enthusiast",
                ]
            }}
            />
    );
}

export default TypewriterComponent;