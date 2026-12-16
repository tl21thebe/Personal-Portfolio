import Typing from "@/components/Typing";
import Image from "next/image";
import About from "@/components/About";
import Skills from "@/components/Skills";
import ContactMe from "@/components/ContactMe";
import ScrollAnimation from "@/components/ScrollAnimation";
import { AiFillGithub, AiFillInstagram, AiFillLinkedin, AiFillGoogleCircle } from "react-icons/ai";

export default function Home() {
  return (
    <main className="flex flex-col">
      <section className="flex flex-1 flex-col items-center justify-center gap-8 bg-zinc-50 px-4 py-12 font-montserrat sm:flex-row-reverse sm:gap-10 sm:px-8 sm:py-16 lg:gap-16 lg:px-16">
          <div className="flex w-full max-w-2xl flex-col items-center gap-2 text-center sm:items-start sm:text-left">
            <ScrollAnimation delay={550}>
              <h1 className="text-4xl font-semibold leading-tight tracking-tight text-black sm:text-5xl">
                Hi There!
              </h1>
            </ScrollAnimation>
            <ScrollAnimation delay={850}>
              <h1 className="text-4xl font-semibold leading-tight tracking-tight text-black sm:text-5xl lg:text-6xl">
                I&apos;m <span className="text-[#4888FF]">Tiego Mokwena</span>
              </h1>
            </ScrollAnimation>
            <ScrollAnimation delay={950}>
              <div className="typing-homeclass">
                <Typing />
              </div>
            </ScrollAnimation>
            <ScrollAnimation delay={950}>
              <div className="sociallink-home">
                <ul className="home-about-social-links">
                  <li className="socialicons">
                    <a href="https://github.com/tl21thebe" target="_blank" rel="noreferrer">
                      <AiFillGithub />
                    </a>
                  </li>
                  <li className="socialicons">
                    <a href="https://www.linkedin.com/in/tiego-mokwena" target="_blank" rel="noreferrer">
                      <AiFillLinkedin />
                    </a>
                  </li>
                  <li className="socialicons">
                    <a href="https://www.instagram.com/tiego_mokwena" target="_blank" rel="noreferrer">
                      <AiFillInstagram />
                    </a>
                  </li>
                  <li className="socialicons">
                    <a href="mailto:tl21thebe@gmail.com" target="_blank" rel="noreferrer">
                      <AiFillGoogleCircle />
                    </a>
                  </li>
                </ul>
              </div>
            </ScrollAnimation>
          </div>
          <ScrollAnimation delay={950}>
            <div className="w-full max-w-sm sm:max-w-md">
              <Image 
                src="/portrait/Tiego-Mokwena.jpeg"
                alt="Tiego Mokwena"
                width={800}
                height={900}
                priority
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 35vw"
                className="h-auto w-full rounded-md"
                />
            </div>
          </ScrollAnimation>
      </section>
      <About />
      <Skills />
      <ContactMe />
    </main>
  );
}
