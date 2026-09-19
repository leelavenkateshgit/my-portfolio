"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Sparkles, Cpu, BookOpen, Bot } from "lucide-react";

interface ProjectItem {
    id: string;
    number: string;
    title: string;
    description: string;
    icon: typeof Sparkles;
    tags: string[];
    liveUrl?: string;
    githubUrl?: string;
    statusBadge?: string;
}

const projects: ProjectItem[] = [
    {
        id: "lms",
        number: "01",
        title: "AI-Powered Learning Management System",
        description: "An intelligent, responsive learning management platform featuring interactive student and instructor dashboards, course catalogs, analytics tracking, and student progress evaluation.",
        icon: BookOpen,
        tags: ["React.js", "Node.js", "REST APIs", "Vite", "Tailwind CSS"],
        liveUrl: "https://lms-portal-zeta.vercel.app/",
    },
    {
        id: "mock-interview",
        number: "02",
        title: "AI Mock Interview Practice",
        description: "An AI-powered interview preparation platform that helps candidates practice technical and HR interviews, receive feedback on their responses, and identify areas for improvement.",
        icon: Bot,
        tags: ["Next.js", "React", "AI / LLM", "Web Speech API", "TypeScript"],
        statusBadge: "Active Development",
    },
    {
        id: "quantum-optimization",
        number: "03",
        title: "Quantum-Inspired Optimization",
        description: "A sustainable computing platform leveraging Quantum-Inspired Genetic Algorithms (QIGA) and Q-bit probability states to balance distributed CPU workloads and minimize grid carbon footprints.",
        icon: Cpu,
        tags: ["Python", "Quantum-Inspired GA", "HTML5 Canvas", "Green Computing"],
        liveUrl: "https://quantum-optimization.vercel.app/",
    },
];

export default function Projects() {
    return (
        <section id="projects" className="py-24 relative overflow-hidden">
            {/* Background accents */}
            <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-[150px] pointer-events-none" />
            <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
                        Featured <span className="text-transparent bg-clip-text text-gradient-purple-cyan">Projects</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full glow-purple" />
                    <p className="text-gray-400 max-w-2xl mx-auto mt-4 text-sm md:text-base">
                        Explore hand-crafted intelligent systems, cloud optimization algorithms, and modern web applications.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => {
                        const IconComponent = project.icon;
                        return (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="glass-card rounded-2xl overflow-hidden group hover:border-cyan-500/40 transition-all duration-500 flex flex-col h-full relative"
                            >
                                {/* Project Card Header Banner */}
                                <div className="relative h-48 w-full overflow-hidden bg-gradient-to-b from-white/5 to-transparent flex items-center justify-center border-b border-white/5 group-hover:border-cyan-500/20 transition-all duration-300">
                                    <div className="absolute top-4 left-4 z-20">
                                        <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 tracking-widest">
                                            {project.number}
                                        </span>
                                    </div>

                                    {project.statusBadge && (
                                        <div className="absolute top-4 right-4 z-20">
                                            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/30 flex items-center gap-1.5">
                                                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                                                {project.statusBadge}
                                            </span>
                                        </div>
                                    )}

                                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                                    
                                    <div className="relative z-10 p-6 rounded-2xl bg-black/40 border border-white/10 group-hover:scale-110 group-hover:border-cyan-500/40 group-hover:glow-cyan transition-all duration-500">
                                        <IconComponent className="w-12 h-12 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
                                    </div>
                                </div>

                                <div className="p-6 flex flex-col flex-grow">
                                    <h3 className="text-2xl font-bold font-heading mb-3 text-gray-100 group-hover:text-cyan-400 transition-colors">
                                        {project.title}
                                    </h3>
                                    <p className="text-gray-400 mb-6 flex-grow leading-relaxed text-sm md:text-base">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                                        {project.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-cyan-200 border border-white/10"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                                        {project.liveUrl ? (
                                            <a
                                                href={project.liveUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 border border-cyan-500/40 hover:from-cyan-500 hover:to-blue-600 hover:text-white transition-all duration-300 font-medium text-sm shadow-sm"
                                            >
                                                <ExternalLink className="w-4 h-4" />
                                                Live Demo
                                            </a>
                                        ) : (
                                            <div className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 text-gray-400 border border-white/5 text-xs font-medium cursor-default select-none">
                                                <span>Live Demo Coming Soon</span>
                                            </div>
                                        )}

                                        {project.githubUrl ? (
                                            <a
                                                href={project.githubUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 text-white hover:bg-white/10 hover:border-white/30 border border-white/10 transition-colors font-medium text-sm"
                                            >
                                                <Github className="w-4 h-4" />
                                                Source Code
                                            </a>
                                        ) : (
                                            <a
                                                href="https://github.com/leelavenkateshgit"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 text-gray-300 hover:text-white hover:bg-white/10 border border-white/10 transition-colors font-medium text-xs text-center"
                                                title="View developer GitHub profile"
                                            >
                                                <Github className="w-3.5 h-3.5" />
                                                GitHub Profile
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="mt-16 text-center"
                >
                    <a
                        href="https://github.com/leelavenkateshgit"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-8 py-4 rounded-full glass border border-white/10 hover:border-purple-500/50 hover:bg-white/5 hover:glow-purple transition-all duration-300 font-semibold text-gray-300 hover:text-white"
                    >
                        <Github className="w-5 h-5" />
                        View More on GitHub
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
