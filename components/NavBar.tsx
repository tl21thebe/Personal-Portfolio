import React, { useState } from "react";

import Link from "next/link";
import { CgGitBranch } from "react-icons/cg";
import {
    AiFillStar,
    AiOutlineHome,
    AiOutlineFundProjectionScreen,
} from "react-icons/ai";
import { GraduationCap } from "lucide-react";
import { CgFileDocument } from "react-icons/cg";
import { usePathname } from "next/navigation";

const NavLinks = [
    { label: 'Home', href: '/'},
    { label: 'Projects', href: '/projects'},
    { label: 'Certifications', href: '/projects'},
]

export default function NavBar() {
    const pathname = usePathname()

    const [scrolled, setScrolled] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const id = requestAnimationFrame(() => {
            setMounted(true);
        });

        return () => cancelAnimationFrame(id);
    }, []);

    
}