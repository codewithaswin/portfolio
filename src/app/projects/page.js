"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Server, Database, Layout } from "lucide-react";

export default function Projects() {
    const projects = [
        {
            title: "Get Any Car",
            description: "A comprehensive vehicle management platform providing Admin, Seller, and User dashboards with role-based access control.",
            tags: ["Django", "Django REST Framework", "React", "PostgreSQL"],
            links: {
                // github: "#", // No live link in resume, placeholder
                // demo: "#"
            },
            features: [
                "Built RESTful APIs for user management, product upload, and subscription handling.",
                "Implemented real-time chat for Admin-Seller and User-Seller communication.",
                "My Role: Backend Architecture, API Development, and Database Optimization."
            ],
            icon: <Server size={40} className="text-[var(--accent)]" />
        }
    ];

    return (
        <div className="container mx-auto px-6 py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="mb-12">
                    <h1 className="text-4xl font-bold mb-4">Projects</h1>
                    <p className="text-lg text-[var(--muted)]">
                        A selection of my recent work in full-stack development.
                    </p>
                </div>

                <div className="grid md:grid-cols-1 gap-8">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="group border border-[var(--border)] rounded-2xl p-8 hover:border-[var(--accent)] transition-all hover:shadow-lg bg-[var(--background)]"
                        >
                            <div className="flex flex-col md:flex-row justify-between md:items-start gap-6">
                                <div className="flex-1">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                                            {project.icon}
                                        </div>
                                        <h2 className="text-3xl font-bold">{project.title}</h2>
                                    </div>

                                    <p className="text-lg text-[var(--muted)] mb-6 leading-relaxed">
                                        {project.description}
                                    </p>

                                    <div className="mb-6">
                                        <h3 className="font-semibold mb-2">Key Highlights:</h3>
                                        <ul className="list-disc list-inside text-[var(--muted)] space-y-2">
                                            {project.features.map((feature, i) => (
                                                <li key={i}>{feature}</li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mt-auto">
                                        {project.tags.map((tag, i) => (
                                            <span key={i} className="px-3 py-1 bg-[var(--border)] text-[var(--background)] rounded-full text-xs font-semibold">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Optional: Add a project screenshot placeholder here if available */}
                                {/* <div className="w-full md:w-1/3 aspect-video bg-[var(--border)] rounded-xl" /> */}
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
