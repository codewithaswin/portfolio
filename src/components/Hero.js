"use client";

import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { motion } from "framer-motion";

const quote = {
    initial: { opacity: 1 },
    animate: {
        opacity: 1,
        transition: {
            delay: 0.5,
            staggerChildren: 0.08,
        },
    },
};

const singleWord = {
    initial: { opacity: 0, y: 50 },
    animate: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 1,
        },
    },
};

export default function Hero() {
    return (
        <section className="flex items-start text-[var(--foreground)] w-full min-h-screen relative pl-8 md:pl-0 pt-4 md:pt-0">
            <div className='w-full h-full inline-block z-0 bg-[var(--background)] p-6 pt-0 md:px-32 md:pb-32 md:pt-0'>
                <div className="flex flex-col md:flex-row items-center justify-between w-full">

                    {/* Image Side */}
                    <div className='w-1/2 md:w-1/2 relative'>
                        <div className="w-full h-auto hidden md:inline-block md:w-full">
                            <img src="/hero.png" alt="Hero Image" className="w-full h-auto" />
                        </div>
                    </div>

                    {/* Text Side - Word by Word Staggered Reveal */}
                    <div className='w-full md:w-1/2 flex flex-col items-center self-center lg:items-start mt-4 md:mt-0'>
                        <motion.div
                            className='!text-left w-full overflow-hidden'
                            variants={quote}
                            initial="initial"
                            animate="animate"
                        >
                            <h1 className='text-5xl md:text-6xl font-bold capitalize leading-tight mb-4 text-left'>
                                {/* Split text into words manually to ensure perfect wrapping/animation control */}
                                {"Turning Vision Into Reality With Code.".split(" ").map((word, index) => (
                                    <motion.span key={word + "-" + index} className="inline-block" variants={singleWord}>
                                        {word}&nbsp;
                                    </motion.span>
                                ))}
                            </h1>
                        </motion.div>

                        <p className='my-4 text-base font-medium text-[var(--foreground)] opacity-80 md:text-lg'>
                            As a skilled <strong>Python Developer</strong>, I am dedicated to turning ideas into innovative web applications.
                            Explore my latest projects and articles, showcasing my expertise in <strong>Django</strong> and <strong>DRF</strong>.
                        </p>

                        <div className='flex items-center self-start mt-2 gap-4'>
                            <a href="/resume.pdf" target={"_blank"}
                                className="flex items-center bg-[var(--foreground)] text-[var(--background)] p-2.5 px-6 rounded-lg text-lg font-semibold hover:bg-[var(--background)] hover:text-[var(--foreground)] border-2 border-transparent hover:border-[var(--foreground)] transition-all duration-300"
                            >
                                Resume <Download className={"w-6 h-6 ml-1"} />
                            </a>
                            <Link href="mailto:aswin.k1819@gmail.com" target={"_blank"}
                                className="ml-4 text-lg font-medium capitalize text-[var(--foreground)] underline underline-offset-4 hover:no-underline"
                            >
                                Contact
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
