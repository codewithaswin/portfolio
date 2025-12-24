"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Moon, Sun, Github, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

const CustomLink = ({ href, title, className = "" }) => {
    const pathname = usePathname();
    return (
        <Link href={href} className={`${className} relative group`}>
            {title}
            <span className={`h-[2px] inline-block bg-[var(--foreground)] absolute left-0 -bottom-0.5 group-hover:w-full transition-[width] ease duration-300 ${pathname === href ? 'w-full' : 'w-0'}`}>&nbsp;</span>
        </Link>
    );
};

export default function Navbar() {
    const [theme, setTheme] = useState("light");

    const toggleTheme = () => {
        const newTheme = theme === "light" ? "dark" : "light";
        setTheme(newTheme);
        localStorage.setItem("theme", newTheme);
        document.documentElement.setAttribute("data-theme", newTheme);
    };

    return (
        <header className="w-full px-4 py-4 md:px-8 md:py-8 lg:px-32 font-medium flex items-center justify-between relative z-50">
            <div className="w-full flex justify-between items-center">

                {/* Navigation Links - Always visible */}
                <nav className="flex gap-4 md:gap-8 text-sm md:text-base">
                    <CustomLink href="/" title="Home" />
                    <CustomLink href="/about" title="About" />
                    <CustomLink href="/projects" title="Projects" />
                </nav>

                {/* Right side - Social icons and theme toggle */}
                <nav className="flex items-center justify-center flex-wrap gap-3 md:gap-6">
                    <a href="https://github.com/aswink1819" target={"_blank"} className="w-5 h-5 md:w-6 md:h-6 hover:scale-125 transition-transform duration-200">
                        <Github />
                    </a>
                    <a href="https://linkedin.com/in/aswin-krishna-k" target={"_blank"} className="w-5 h-5 md:w-6 md:h-6 hover:scale-125 transition-transform duration-200">
                        <Linkedin />
                    </a>

                    <button onClick={toggleTheme} className="ml-1 md:ml-3 flex items-center justify-center rounded-full p-1 hover:scale-110 transition-transform duration-200 bg-[var(--foreground)] text-[var(--background)]">
                        {theme === "light" ? <Moon size={16} className={"fill-current"} /> : <Sun size={16} className={"fill-current"} />}
                    </button>
                </nav>
            </div>
        </header>
    );
}
