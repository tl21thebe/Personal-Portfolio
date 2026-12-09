import Typing from "@/components/Typing";
import { AiFillGithub, AiFillInstagram, AiFillLinkedin, AiFillGoogleCircle } from "react-icons/ai";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-end pr-35 justify-center bg-zinc-50 font-montserrat dark:bg-black">
        
        <div className="flex flex-col items-center gap-2 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-6xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Hi There!
          </h1>
          <br/>
          <h1 className="max-w-lg text-7xl font-semibold leading-15 tracking-tight text-black dark:text-zinc-50">
            I&apos;m <span className="whitespace-nowrap text-[#4888FF]">Tiego Mokwena</span>
          </h1>
          <div className="typing-homeclass">
            <Typing />
          </div>
          <div className="sociallink-home">
            <ul className="homeaboutsociallinks">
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
            </ul>
          </div>
        </div>
        
    </div>
  );
}
