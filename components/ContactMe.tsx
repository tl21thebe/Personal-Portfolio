import React from "react"; 
import { PhoneCall , Mail }  from "lucide-react";
import ScrollAnimation from "./ScrollAnimation";

const ContactMe: React.FC = () => {
    return (
        <section className="mb-16 flex flex-col sm:mb-24">
            <div className="flex flex-col items-start justify-center bg-zinc px-4 pt-5 sm:px-8 lg:px-16">
                <ScrollAnimation delay={650}>
                    <h1 className="text-4xl font-semibold leading-tight tracking-tight text-black sm:text-5xl">
                        Contact Me.
                    </h1>
                </ScrollAnimation>
            </div>
            <div className="mt-8 mb-10 flex w-full flex-col items-start px-4 sm:mt-12 sm:px-8 lg:items-end lg:px-16">
                <ScrollAnimation delay={650}>
                    <div className="flex w-full flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-3 lg:w-auto">
                        <h2 className="flex min-w-0 items-center gap-3 text-lg font-semibold text-[#4a464e] sm:text-xl">
                            <PhoneCall className="size-5 shrink-0" />
                            (+27) 76 623 1717
                        </h2>
                        <h2 className="hidden text-xl font-semibold text-[#4888FF] sm:block">
                            |
                        </h2>
                        <h2 className="flex min-w-0 items-center gap-3 text-lg font-semibold text-[#4a464e] sm:text-xl">
                            <Mail className="size-5 shrink-0" />
                            <a href="mailto:tl21thebe@gmail.com" className="break-all text-[#4a464e] transition-colors duration-300 hover:text-[#4888FF]">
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