import { useState } from 'react';
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { personalInfo, projects, skills } from '../../constants/portfolioData';
import { Button } from '../../components/ui/Button';
import { ResumeModal } from '../../../resume/components/ResumeModal';

interface LandingProps {
    children?: ReactNode;
}

function Landing({ children }: LandingProps) {
    const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

    return (
        <>
            {/* HERO SECTION */}
            <section className="relative w-full min-h-screen flex justify-center items-center overflow-hidden bg-white">
                {/* Subtle monochrome dot-grid background with soft fade */}
                <div
                    className="pointer-events-none absolute inset-0 bg-dot-grid opacity-45"
                    style={{
                        maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 75%)',
                        WebkitMaskImage: 'radial-gradient(ellipse at center, black 35%, transparent 75%)',
                    }}
                    aria-hidden="true"
                />

                <div className="relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl w-full mx-auto px-6 md:px-10 py-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                        className="flex justify-center lg:justify-end"
                    >
                        <div className="relative rounded-full p-2 bg-white border border-gray-200 ring-8 ring-gray-50 shadow-xl">
                            <img
                                className="rounded-full w-64 h-64 sm:w-80 sm:h-80 xl:w-96 xl:h-96 object-cover"
                                src={personalInfo.profileImage}
                                alt={personalInfo.name}
                                fetchPriority="high"
                            />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
                        className="flex flex-col items-center lg:items-start justify-center text-center lg:text-left"
                    >
                        <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-widest text-gray-600 bg-gray-100 border border-gray-200 mb-5">
                            {personalInfo.greeting}
                        </span>
                        <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-primary-text leading-tight">
                            {personalInfo.name}
                        </h1>
                        <p className="mt-3 text-xl sm:text-2xl font-light text-gray-600">
                            {personalInfo.role}
                        </p>

                        <div className="flex flex-wrap gap-3 mt-8 justify-center lg:justify-start">
                            <Button
                                variant="primary"
                                className="text-base px-7 py-3"
                                onClick={() => setIsResumeModalOpen(true)}
                            >
                                View CV
                            </Button>
                            {personalInfo.github && (
                                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
                                    <Button variant="outline" className="text-base px-6 py-3">
                                        GitHub
                                    </Button>
                                </a>
                            )}
                            {personalInfo.linkedin && (
                                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
                                    <Button variant="outline" className="text-base px-6 py-3">
                                        LinkedIn
                                    </Button>
                                </a>
                            )}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ABOUT ME SECTION */}
            <section id="about" className="scroll-mt-20 py-24 md:py-32 bg-gray-50/80 border-y border-gray-100">
                <div className="max-w-4xl mx-auto px-6 md:px-10 text-center">
                    <span className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                        Introduction
                    </span>
                    <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight text-primary-text mb-8">
                        About Me
                    </h2>
                    <motion.p
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="text-lg md:text-xl text-gray-700 leading-8 md:leading-9 font-light"
                    >
                        I'm Jan Nielsen Añonuevo, a Computer Science graduate from Mapua University with five years of programming experience. My passion for software development began in Junior High at Don Bosco Technical Institute of Makati, where I specialized in Computer Technology. I am proficient in C/C++, PHP, Java, HTML, CSS, JavaScript, SQL, and Python, and familiar with frameworks like Bootstrap, Tailwind CSS, and ReactJS. My strong foundation in programming allows me to quickly adapt to new languages and technologies.
                    </motion.p>
                </div>
            </section>

            {/* TECH STACK SECTION */}
            <section id="techstack" className="scroll-mt-20 py-24 md:py-32 bg-white">
                <div className="max-w-6xl mx-auto px-6 md:px-10">
                    <div className="text-center mb-14 md:mb-16">
                        <span className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                            Tools &amp; Technologies
                        </span>
                        <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight text-primary-text">
                            Tech Stack
                        </h2>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6">
                        {skills.map((skill, index) => (
                            <motion.div
                                key={skill.id}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                className="group flex flex-col justify-center items-center p-6 rounded-2xl bg-gray-50/70 border border-gray-200 hover:bg-white hover:border-gray-300 hover:shadow-md transition-all duration-300"
                            >
                                <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl bg-white border border-gray-100 shadow-xs flex items-center justify-center p-3 overflow-hidden group-hover:-translate-y-1 transition-transform duration-300">
                                    <img
                                        className="w-full h-full object-contain"
                                        src={skill.image}
                                        alt={skill.name}
                                        loading="lazy"
                                        decoding="async"
                                    />
                                </div>
                                <h3 className="mt-4 text-sm md:text-base font-medium text-center text-primary-text">
                                    {skill.name}
                                </h3>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* PROJECTS SECTION */}
            <section id="projects" className="scroll-mt-20 py-24 md:py-32 bg-gray-50/80 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-6 md:px-10">
                    <div className="text-center mb-14 md:mb-16">
                        <span className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                            Selected Work
                        </span>
                        <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight text-primary-text">
                            Projects, Contributions &amp; Experience
                        </h2>
                        <p className="mt-3 text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
                            A selection of hackathons, freelance builds, research work, and web applications.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                        {projects.map((project, index) => (
                            <motion.article
                                key={project.id}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.08 }}
                                className="group flex flex-col bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-lg hover:border-gray-300 transition-all duration-300"
                            >
                                <div className="w-full aspect-[16/10] bg-gray-100 overflow-hidden border-b border-gray-100">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                                    />
                                </div>

                                <div className="flex flex-col flex-1 p-6 sm:p-7">
                                    <h3 className="text-xl sm:text-2xl font-bold text-primary-text leading-snug">
                                        {project.title}
                                    </h3>
                                    <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed flex-1">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-3 mt-6 pt-5 border-t border-gray-100">
                                        {project.liveDemo && (
                                            <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                                                <Button variant="primary" className="gap-1.5">
                                                    <span>Live Demo</span>
                                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                                    </svg>
                                                </Button>
                                            </a>
                                        )}
                                        {project.githubLink && (
                                            <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                                                <Button variant={project.liveDemo ? 'outline' : 'primary'}>
                                                    GitHub
                                                </Button>
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* INJECTED FEATURES */}
            {children}

            <ResumeModal
                isOpen={isResumeModalOpen}
                onClose={() => setIsResumeModalOpen(false)}
                cvLink={personalInfo.cvLink}
            />
        </>
    )
}

export default Landing