"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CgFileDocument, CgGitBranch } from "react-icons/cg";
import { ImBlog } from "react-icons/im";
import {
  AiFillStar,
  AiOutlineHome,
  AiOutlineFundProjectionScreen,
} from "react-icons/ai";
import { GraduationCap } from "lucide-react";

export default function NavBar() {
  const [expand, setExpand] = useState(false);
  const [navColour, setNavColour] = useState(false);

  useEffect(() => {
    function scrollHandler() {
      setNavColour(window.scrollY >= 20);
    }

    scrollHandler();
    window.addEventListener("scroll", scrollHandler);
    return () => window.removeEventListener("scroll", scrollHandler);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl transition-shadow duration-300 ${
        navColour ? "shadow-md shadow-slate-900/5" : "shadow-sm shadow-slate-900/[0.03]"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-8"
      >
        <Link
          href="/"
          onClick={() => setExpand(false)}
          className="group inline-flex items-center gap-2.5"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#4888FF] shadow-[0_0_12px_#4888FF80] transition-transform group-hover:scale-125" />
          <span className="text-lg font-bold tracking-[0.16em] text-slate-900 sm:text-base">
            TIEGO MOKWENA
          </span>
        </Link>

        <button
          type="button"
          aria-label={expand ? "Close menu" : "Open menu"}
          aria-expanded={expand}
          aria-controls="site-menu"
          onClick={() => setExpand((currentExpand) => !currentExpand)}
          className="inline-flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-slate-200 text-slate-700 transition hover:border-[#4888FF]/40 hover:text-[#4888FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4888FF] md:hidden"
        >
          <span
            className={`h-0.5 w-5 rounded-full bg-current transition-transform ${
              expand ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-5 rounded-full bg-current transition-opacity ${
              expand ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-5 rounded-full bg-current transition-transform ${
              expand ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>

        <div
          id="site-menu"
          className={`absolute inset-x-0 top-full flex-col gap-1 border-b border-slate-200 bg-white/95 px-5 py-4 shadow-lg shadow-slate-900/5 backdrop-blur-xl md:static md:flex md:flex-row md:items-center md:gap-1 md:border-0 md:bg-transparent md:p-0 md:shadow-none ${
            expand ? "flex" : "hidden"
          }`}
        >
          <Link
            href="/"
            onClick={() => setExpand(false)}
            className="inline-flex items-center gap-2 rounded-lg px-3 py-4 text-lg font-medium text-slate-600 transition hover:bg-blue-50 hover:text-[#3269d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4888FF]"
          >
            <AiOutlineHome aria-hidden="true" className="text-base" />
            Home
          </Link>
          <Link
            href="/projects"
            onClick={() => setExpand(false)}
            className="inline-flex items-center gap-2 rounded-lg px-3 py-4 text-lg font-medium text-slate-600 transition hover:bg-blue-50 hover:text-[#3269d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4888FF]"
          >
            <AiOutlineFundProjectionScreen aria-hidden="true" className="text-base" />
            Projects
          </Link>
          <Link
            href="/cv"
            onClick={() => setExpand(false)}
            className="inline-flex items-center gap-2 rounded-lg px-3 py-4 text-lg font-medium text-slate-600 transition hover:bg-blue-50 hover:text-[#3269d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4888FF]"
          >
            <CgFileDocument aria-hidden="true" className="text-base" />
            CV
          </Link>
          <Link
            href="/education"
            onClick={() => setExpand(false)}
            className="inline-flex items-center gap-2 rounded-lg px-3 py-4 text-lg font-medium text-slate-600 transition hover:bg-blue-50 hover:text-[#3269d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4888FF]"
          >
            <GraduationCap aria-hidden="true" className="size-4" />
            Education
          </Link>
          <Link
            href="/certificates"
            onClick={() => setExpand(false)}
            className="inline-flex items-center gap-2 rounded-lg px-3 py-4 text-lg font-medium text-slate-600 transition hover:bg-blue-50 hover:text-[#3269d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4888FF]"
          >
            <ImBlog aria-hidden="true" className="text-base" />
            Certificates
          </Link>
          <a
            href="https://github.com/tl21thebe/Personal-Portfolio"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setExpand(false)}
            aria-label="View the portfolio repository on GitHub"
            className="ml-0 inline-flex items-center justify-center gap-2 rounded-lg bg-[#4888FF] px-4 py-4 text-lg font-semibold text-white shadow-sm shadow-blue-500/20 transition hover:bg-[#3269d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4888FF] md:ml-2"
          >
            <CgGitBranch aria-hidden="true" className="text-base" />
            <AiFillStar aria-hidden="true" className="text-base" />
            GitHub
          </a>
        </div>
      </nav>
    </header>
  );
}