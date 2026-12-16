import React from "react"; 
import { PhoneCall , Mail }  from "lucide-react";
import ScrollAnimation from "./ScrollAnimation";

const ContactMe: React.FC = () => {
    return (
        <section className="flex flex-col mb-25">
            <div className="flex flex-col flex-1 items-start mt-5 mt-10 pl-20 justify-center bg-zinc">
                <ScrollAnimation delay={650}>
                    <h1 className="max-w-xl text-5xl font-semibold leading-10 tracking-tight text-black">
                        Contact Me.
                    </h1>
                </ScrollAnimation>
            </div>
            <div className="flex flex-col flex-1 items-end pr-72 mt-15 mb-10">
                <ScrollAnimation delay={650}>
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <h2 className="text-3xl font-semibold text-[#4a464e]">
                            <PhoneCall className="inline mr-6" />
                            (+27) 76 623 1717
                        </h2>
                        <h2 className="text-3xl font-semibold text-[#4888FF]">
                            |
                        </h2>
                        <h2 className="text-3xl font-semibold text-[#4a464e]">
                            <Mail className="inline mr-6" />
                            <a href="mailto:tl21thebe@gmail.com" className="text-[#4a464e] hover:text-[#4888FF] transition-colors duration-300">
                                tl21thebe@gmail.com
                            </a>
                        </h2>
                    </div>
                </ScrollAnimation>
            </div>
        </section>
    )
}

export default ContactMe;