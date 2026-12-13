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
      <div className="flex flex-col sm:flex-row-reverse gap-50 flex-1 items-end mt-10 pr-35 justify-center bg-zinc-50 font-montserrat">
          <div className="flex flex-col items-center mb-10 gap-2 text-center sm:items-start sm:text-left">
            <ScrollAnimation delay={550}>
              <h1 className="max-w-xs text-5xl font-semibold leading-10 tracking-tight text-black">
                Hi There!
              </h1>
            </ScrollAnimation>
            <br/>
            <ScrollAnimation delay={850}>
              <h1 className="max-w-lg text-6xl font-semibold leading-15 tracking-tight text-black">
                I&apos;m <span className="whitespace-nowrap text-[#4888FF]">Tiego Mokwena</span>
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
            <div className="flex flex-col sm:items-center pl-20 mb-10">
              <Image 
                src="/portrait/Tiego-Mokwena.jpeg"
                alt="Tiego Mokwena"
                width={800}
                height={900}
                className="rounded-md"
                />
            </div>
          </ScrollAnimation>
      </div>
      <About />
      <Skills />
      <ContactMe />
    </main>
  );
}
