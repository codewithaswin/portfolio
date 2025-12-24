"use client";

import { motion, useMotionValue, useTransform, useSpring, useInView, useScroll } from "framer-motion";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { Calendar, Briefcase, GraduationCap, Code } from "lucide-react";

// Animated Numbers Component
const AnimatedNumber = ({ value }) => {
    const ref = useRef(null);
    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, { duration: 3000 });
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView) {
            motionValue.set(value);
        }
    }, [isInView, value, motionValue]);

    useEffect(() => {
        springValue.on("change", (latest) => {
            if (ref.current && latest.toFixed(0) <= value) {
                ref.current.textContent = latest.toFixed(0);
            }
        });
    }, [springValue, value]);

    return <span ref={ref}></span>;
}

export default function About() {
    const experienceRef = useRef(null);
    const educationRef = useRef(null);

    const experiences = [
        {
            company: "Senscript technologies",
            role: "Python Developer Intern",
            period: "03/2025 – Present",
            location: "Infopark Kochi, Kerala",
            description: [
                "Developing and maintaining scalable backend systems using Django and Django REST Framework.",
                "Designed and implemented RESTful APIs for seamless frontend-backend communication.",
                "Integrated Oracle VBCS to deliver efficient, low-code web solutions.",
                "Collaborated with cross-functional teams ensuring secure, optimized API design."
            ]
        },
        {
            company: "Synnefo solutions",
            role: "Python Full Stack Developer Intern",
            period: "07/2023 – 01/2024",
            location: "Ernakulam, Kerala",
            description: [
                "Assisted in developing Django-based web applications and automation tools.",
                "Supported API development and database operations using MySQL and SQLite.",
                "Participated in debugging, testing, and improving application performance."
            ]
        },
        {
            company: "Aabasoft technologies",
            role: "Technical Support Officer",
            period: "2023 – 2024",
            location: "Kochi, Kerala",
            description: [
                "Analyzed technical issues related to software and system performance.",
                "Provided timely troubleshooting and resolution for user-reported problems."
            ]
        }
    ];

    const education = [
        {
            institution: "Calicut University",
            degree: "Bachelor Of Computer Application",
            period: "2020 – 2023",
            location: "Thrissur, Kerala"
        },
        {
            institution: "Gvhss Cherpu",
            degree: "Computer Science",
            period: "2018 – 2020",
            location: "Thrissur, Kerala"
        }
    ];

    const { scrollYProgress: experienceY } = useScroll({
        target: experienceRef,
        offset: ["start end", "center start"]

    });

    const { scrollYProgress: educationY } = useScroll({
        target: educationRef,
        offset: ["start end", "center start"]
    });

    return (
        <div className="flex w-full flex-col items-center justify-center p-8 pt-0 md:px-32 md:pb-32 md:pt-8 has-[+section]:pt-0">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full"
            >
                <div className="mb-16 w-full text-center">
                    <h1 className="text-3xl md:text-5xl lg:text-8xl font-bold mb-16 w-full text-center">Passion Fuels Purpose! </h1>
                </div>

                <div className="grid w-full grid-cols-1 md:grid-cols-8 gap-16">
                    {/* 1. BIOGRAPHY - spans 3 columns */}
                    <div className="col-span-1 md:col-span-3 flex flex-col items-start justify-start text-[var(--foreground)]">
                        <h2 className="mb-4 text-lg font-bold uppercase text-[var(--foreground)]/75">Biography</h2>
                        <p className="font-medium text-justify">
                            Hi, I'm <strong>Aswin Krishna K</strong>, a results-driven <strong>Python Developer</strong> with strong expertise in designing, developing, and maintaining scalable web applications using <strong>Django</strong> and <strong>Django REST Framework</strong>.
                        </p>
                        <p className="my-4 font-medium text-justify">
                            Proficient in building RESTful APIs, managing relational databases, and integrating third-party services.
                        </p>
                        <p className="font-medium text-justify">
                            Recognized for analytical thinking, problem-solving, and effective collaboration within agile development teams. I look forward to the opportunity to bring my skills to your next project.
                        </p>
                    </div>

                    {/* 2. IMAGE - spans 3 columns */}
                    <div className="col-span-1 md:col-span-3 relative h-max rounded-2xl border-2 border-solid border-[var(--foreground)] bg-[var(--background)] p-8">
                        <div className="absolute top-0 -right-3 -z-10 w-[102%] h-[103%] rounded-[2rem] bg-[var(--foreground)]" />
                        <img
                            src="/profile.jpg"
                            alt="Aswin"
                            className="w-full h-auto rounded-2xl"
                            priority="true"
                        />
                    </div>

                    {/* 3. STATS - spans 2 columns */}
                    <div className="col-span-1 md:col-span-2 flex flex-col items-end justify-center">
                        <div className="flex flex-col items-end justify-center">
                            <span className="inline-block text-7xl font-bold md:text-6xl sm:text-5xl xs:text-4xl">
                                <AnimatedNumber value={1} />+
                            </span>
                            <h2 className="text-xl font-medium capitalize text-[var(--foreground)]/75 md:text-lg sm:text-base xs:text-sm text-right">
                                Projects Completed
                            </h2>
                        </div>
                    </div>


                </div>

                {/* SKILLS */}
                <div className="mt-32 w-full text-center">
                    <h2 className="font-bold text-4xl md:text-6xl lg:text-8xl mb-16 w-full text-center">Skills</h2>

                    {/* Desktop Circular Layout */}
                    <div className="w-full h-screen relative hidden md:flex items-center justify-center rounded-full bg-circularLight dark:bg-circularDark">
                        <motion.div
                            className="flex items-center justify-center rounded-full font-semibold bg-[var(--foreground)] text-[var(--background)] p-8 shadow-[var(--foreground)] cursor-pointer"
                            whileHover={{ scale: 1.05 }}
                        >
                            Web
                        </motion.div>

                        <Skill name="Python" x="-20vw" y="2vw" />
                        <Skill name="Django" x="-5vw" y="-10vw" />
                        <Skill name="DRF" x="20vw" y="6vw" />
                        <Skill name="HTML" x="0vw" y="12vw" />
                        <Skill name="CSS" x="-20vw" y="-15vw" />
                        <Skill name="JavaScript" x="15vw" y="-12vw" />
                        <Skill name="Oracle" x="32vw" y="-5vw" />
                        <Skill name="VBCS" x="0vw" y="-20vw" />
                        <Skill name="SQL" x="-25vw" y="18vw" />
                        <Skill name="Git" x="18vw" y="18vw" />
                    </div>

                    {/* Mobile Grid/Cloud Layout */}
                    <div className="w-full flex md:hidden flex-wrap items-center justify-center gap-4">
                        {["Python", "Django", "DRF", "HTML", "CSS", "JavaScript", "Oracle", "VBCS", "SQL", "Git", "Web"].map((item, index) => (
                            <motion.div
                                key={index}
                                className="flex items-center justify-center rounded-full font-semibold bg-[var(--foreground)] text-[var(--background)] py-3 px-6 shadow-[var(--foreground)] cursor-pointer"
                                whileHover={{ scale: 1.05 }}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                {item}
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* EXPERIENCE & EDUCATION (Reusing existing data in new layout container) */}
                <div className="border-t border-[var(--border)] mt-32 pt-16">
                    <h2 className="font-bold text-4xl md:text-6xl mb-16 w-full text-center">Experience</h2>
                    <div ref={experienceRef} className="w-full md:w-[90%] mx-auto relative">
                        {/* Animated Line */}
                        <div className="absolute left-[35px] top-0 w-[4px] h-full bg-[var(--foreground)]/20 origin-top">
                            <motion.div
                                style={{ scaleY: experienceY }}
                                className="w-full h-full bg-primary origin-top"
                            />
                        </div>

                        <ul className="w-full flex flex-col items-start justify-between ml-0">
                            {experiences.map((exp, index) => (
                                <Details
                                    key={index}
                                    position={exp.role}
                                    company={exp.company}
                                    companyLink=""
                                    time={exp.period}
                                    address={exp.location}
                                    work={exp.description}
                                />
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-32 pt-16 mb-20">
                    <h2 className="font-bold text-4xl md:text-6xl mb-16 w-full text-center">Education</h2>
                    <div ref={educationRef} className="w-full md:w-[90%] mx-auto relative">
                        {/* Animated Line for Education */}
                        <div className="absolute left-[35px] top-0 w-[4px] h-full bg-[var(--foreground)]/20 origin-top">
                            <motion.div
                                style={{ scaleY: educationY }}
                                className="w-full h-full bg-primary origin-top"
                            />
                        </div>

                        <ul className="w-full flex flex-col items-start justify-between ml-0">
                            {education.map((edu, index) => (
                                <Details
                                    key={index}
                                    position={edu.degree}
                                    company={edu.institution}
                                    companyLink=""
                                    time={edu.period}
                                    address={edu.location}
                                    work={[edu.degree]}
                                />
                            ))}
                        </ul>
                    </div>
                </div>


            </motion.div>
        </div>
    );
}

const LiIcon = ({ reference }) => {
    const { scrollYProgress } = useScroll({
        target: reference,
        offset: ["center end", "center center"]
    });

    return (
        <figure className="absolute left-0 stroke-[var(--foreground)] w-[60px] h-[60px] md:w-[75px] md:h-[75px]">
            <svg className="-rotate-90" width="100%" height="100%" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="20" className="stroke-primary stroke-1 fill-none" />
                <motion.circle cx="50" cy="50" r="20" className="stroke-[5px] fill-[var(--background)]"
                    style={{ pathLength: scrollYProgress }}
                />
                <circle cx="50" cy="50" r="10" className="animate-pulse stroke-1 fill-primary" />
            </svg>
        </figure>
    )
}

const Skill = ({ name, x, y }) => {
    return (
        <motion.div
            className="flex items-center justify-center rounded-full font-semibold bg-[var(--foreground)] text-[var(--background)] py-3 px-6 shadow-[var(--foreground)] cursor-pointer absolute"
            whileHover={{ scale: 1.05 }}
            initial={{ x: 0, y: 0 }}
            whileInView={{ x: x, y: y }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
        >
            {name}
        </motion.div>
    )
}

const Details = ({ position, company, companyLink, time, address, work }) => {
    const ref = useRef(null);
    return (
        <li ref={ref} className="my-8 first:mt-0 last:mb-0 w-full mx-auto flex flex-col items-start justify-between pl-20 md:pl-28">
            <LiIcon reference={ref} />
            <motion.div
                initial={{ y: 50 }}
                whileInView={{ y: 0 }}
                transition={{ duration: 0.5, type: "spring" }}
            >
                <h3 className="capitalize font-bold text-2xl text-left">
                    {position}&nbsp;
                    <a href={companyLink} target="_blank" className="capitalize text-primary">@{company}</a>
                </h3>
                <span className="capitalize font-medium text-[var(--muted)]/75 text-left block">
                    {time} | {address}
                </span>
                <div className="font-medium w-full mt-2 text-[var(--foreground)] text-left">
                    {Array.isArray(work) ? work.map((w, i) => <p key={i}>{w}</p>) : <p>{work}</p>}
                </div>
            </motion.div>
        </li>
    )
}
