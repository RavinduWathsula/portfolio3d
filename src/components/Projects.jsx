import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    ExternalLink,
    Github,
    Code2,
    ArrowUpRight,
    Calendar as CalendarIcon,
    ChevronDown,
    ChevronUp,
    Terminal,
} from 'lucide-react'
import { GitHubCalendar } from 'react-github-calendar'
import { Tooltip } from 'react-tooltip'
import 'react-tooltip/dist/react-tooltip.css'

const GITHUB_USERNAME = 'RavinduWathsula'

const PROJECTS = [
    {
        title: 'NexaPOS System',
        repoName: 'NexaPOS-System',
        description:
            'Enterprise-grade POS and retail business management system engineered for mobile phone and electronics stores, featuring RBAC, inventory tracking, and real-time billing.',
        tags: ['React', 'Node.js', 'Express', 'Prisma', 'MySQL'],
        image: '/assets/projects/nexapos_system.jpg',
        githubUrl: 'https://github.com/RavinduWathsula/NexaPOS-System',
    },
    {
        title: 'ShopMate AI App',
        repoName: 'ShopMate-App',
        description:
            'Next-generation smart grocery shopping mobile app powered by an AI YOLO object-detection camera scanner that recognizes real-world items and adds them directly to your cart.',
        tags: ['Flutter', 'Dart', 'FastAPI', 'YOLOv8', 'Python'],
        image: '/assets/projects/shopmate_ai.jpg',
        githubUrl: 'https://github.com/RavinduWathsula/ShopMate-App',
    },
    {
        title: 'Online Vehicle Rental System',
        repoName: 'Vehicle-Rental-',
        description:
            'Comprehensive web application for managing vehicle rentals with 3D interactive previews, real-time availability tracking, user dashboards, and smooth animations.',
        tags: ['React', 'TypeScript', 'Three.js', 'Framer Motion'],
        image: '/assets/projects/vehicle_rental.jpg',
        githubUrl: 'https://github.com/RavinduWathsula/Vehicle-Rental-',
    },
    {
        title: 'Smart Hospital Channeling',
        repoName: 'hospital-doctor-channeling-system',
        description:
            'Full-stack hospital doctor channeling and appointment management system featuring JWT authentication, doctor scheduling, patient queues, and RESTful APIs.',
        tags: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MySQL'],
        image: '/assets/projects/hospital_channeling.jpg',
        githubUrl:
            'https://github.com/RavinduWathsula/hospital-doctor-channeling-system',
    },
    {
        title: 'Hostel Management System',
        repoName: 'Hostel-Management-System',
        description:
            'Full-stack hostel and student accommodation platform with room allocation, fee tracking, Express REST APIs, database integration, and a responsive Tailwind UI.',
        tags: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express'],
        image: '/assets/projects/hostel_management.jpg',
        githubUrl: 'https://github.com/RavinduWathsula/Hostel-Management-System',
    },
    {
        title: 'NeoCart Online Store',
        repoName: 'onlinestore',
        description:
            'Modern full-stack e-commerce storefront featuring a glassmorphism React UI, dynamic product catalog, cart management, and PHP REST API connected to MySQL.',
        tags: ['React', 'Vite', 'Tailwind CSS', 'PHP', 'MySQL'],
        image: '/assets/projects/neocart_store.jpg',
        githubUrl: 'https://github.com/RavinduWathsula/onlinestore',
    },
    {
        title: 'Interactive 3D Portfolio',
        repoName: 'portfolio3d',
        description:
            'High-performance immersive personal portfolio featuring 3D elements, smooth scroll animations, and a cyber-neon design system.',
        tags: ['React', 'Three.js', 'Vite', 'Framer Motion'],
        video: '/assets/projects/Screen Recording 2026-03-06 230704.mp4',
        githubUrl: 'https://github.com/RavinduWathsula/portfolio3d',
        demoUrl: 'https://portfolio3d-ecru-rho.vercel.app',
    },
]

const ProjectCard = ({ project, index }) => {
    const cardRef = useRef(null)
    const [rotateX, setRotateX] = useState(0)
    const [rotateY, setRotateY] = useState(0)

    const handleMouseMove = (e) => {
        if (!cardRef.current) return
        const rect = cardRef.current.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        const centerX = rect.width / 2
        const centerY = rect.height / 2
        setRotateX((y - centerY) / 22)
        setRotateY(-(x - centerX) / 22)
    }

    const handleMouseLeave = () => {
        setRotateX(0)
        setRotateY(0)
    }

    const openGitHubRepo = () => {
        if (project.githubUrl) {
            window.open(project.githubUrl, '_blank', 'noopener,noreferrer')
        }
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            openGitHubRepo()
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: (index % 4) * 0.05 }}
            className="perspective-1000"
        >
            <motion.div
                ref={cardRef}
                role="link"
                tabIndex={0}
                aria-label={`Open ${project.title} on GitHub`}
                onClick={openGitHubRepo}
                onKeyDown={handleKeyDown}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d',
                }}
                className="group relative h-full flex flex-col bg-[#ffffff03] backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-neon-blue/50 transition-all duration-500 cursor-pointer shadow-2xl focus:outline-none focus:ring-2 focus:ring-neon-blue/60"
            >
                {/* Visual Preview Layer */}
                <div className="relative aspect-video w-full overflow-hidden border-b border-white/5 shrink-0">
                    <div className="absolute inset-0 bg-[#070a14]" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,243,255,0.08)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none" />

                    {/* Top-right Quick Action Badges */}
                    <div className="absolute top-3 right-3 flex items-center gap-2 z-20">
                        {project.demoUrl && (
                            <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                aria-label={`Live demo for ${project.title}`}
                                className="p-2 rounded-full bg-[#070b14]/85 backdrop-blur-md border border-white/15 text-gray-200 hover:text-neon-blue hover:border-neon-blue/50 transition-all"
                            >
                                <ExternalLink size={14} />
                            </a>
                        )}
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`${project.title} GitHub repository`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#070b14]/85 backdrop-blur-md border border-white/15 text-gray-200 group-hover:border-neon-blue/50 group-hover:text-neon-blue transition-all no-underline text-[11px] font-bold uppercase tracking-wider"
                        >
                            <Github size={13} />
                            <span>GitHub</span>
                        </a>
                    </div>

                    {/* Media Base or Built-in Blueprint Preview */}
                    <div className="absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-[1.03]">
                        {project.video ? (
                            <video
                                src={project.video}
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-full object-cover opacity-95 group-hover:opacity-100 transition-all duration-700"
                            />
                        ) : project.image ? (
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover object-center opacity-95 group-hover:opacity-100 transition-all duration-700"
                            />
                        ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#091224] via-[#0c0a1d] to-[#060913]">
                                <div className="w-14 h-14 rounded-2xl bg-neon-blue/10 border border-neon-blue/25 flex items-center justify-center mb-3 group-hover:border-neon-blue/60 group-hover:shadow-[0_0_25px_rgba(0,243,255,0.2)] transition-all">
                                    <Terminal size={24} className="text-neon-blue" />
                                </div>
                                <span className="font-mono text-xs text-neon-blue/80 tracking-wide truncate max-w-full">
                                    {GITHUB_USERNAME}/{project.repoName}
                                </span>
                            </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#080b14]/65 via-transparent to-transparent pointer-events-none" />
                    </div>
                </div>

                <div
                    className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5"
                    style={{ transform: 'translateZ(24px)' }}
                >
                    <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-neon-blue/80 tracking-widest uppercase">
                            <Code2 size={11} className="text-neon-blue" />
                            <span>P-{100 + index}</span>
                        </div>
                        <div className="flex justify-between items-start gap-2.5">
                            <h3 className="text-base sm:text-lg font-black text-white tracking-tight group-hover:text-neon-blue transition-colors break-words min-w-0">
                                {project.title}
                            </h3>
                            <ArrowUpRight
                                className="text-white/30 group-hover:text-neon-blue group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                                size={17}
                            />
                        </div>
                        <p className="text-gray-400 text-xs sm:text-[13px] font-normal leading-relaxed line-clamp-3 break-words min-w-0">
                            {project.description}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                            <span
                                key={tag}
                                className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-white/5 rounded-md border border-white/10 text-gray-400 group-hover:text-neon-blue group-hover:border-neon-blue/25 transition-all"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </motion.div>
        </motion.div>
    )
}

const Projects = () => {
    const [githubYear, setGithubYear] = useState(new Date().getFullYear())
    const [showAllProjects, setShowAllProjects] = useState(false)

    const visibleProjects = showAllProjects ? PROJECTS : PROJECTS.slice(0, 4)
    const remainingCount = PROJECTS.length - 4

    return (
        <section
            id="projects"
            className="py-16 md:py-28 bg-transparent flex items-center justify-center overflow-x-clip w-full"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 w-full">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-10 sm:mb-12 md:mb-14 gap-6 w-full">
                    <div className="space-y-4">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 'some' }}
                            className="flex items-center gap-4"
                        >
                            <div className="w-10 h-px bg-neon-blue" />
                            <span className="text-xs font-bold uppercase tracking-[0.25em] text-neon-blue">
                                Selected Works
                            </span>
                        </motion.div>
                        <h2 className="text-[clamp(2rem,8.5vw,4.5rem)] font-black text-white tracking-tight leading-[1.02] overflow-visible py-2">
                            FEATURED <br />{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple via-neon-blue to-neon-purple italic pr-2 sm:pr-3">
                                ENGINEERING&nbsp;
                            </span>
                        </h2>
                    </div>
                </div>

                {/* Projects Grid (Main 4 + Expandable 3 Others) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 max-w-4xl mx-auto w-full">
                    <AnimatePresence>
                        {visibleProjects.map((project, index) => (
                            <ProjectCard
                                key={project.title}
                                project={project}
                                index={index}
                            />
                        ))}
                    </AnimatePresence>
                </div>

                {/* Show More / Show Less Projects Toggle */}
                {remainingCount > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        className="mt-10 sm:mt-12 flex justify-center"
                    >
                        <button
                            type="button"
                            onClick={() => setShowAllProjects((prev) => !prev)}
                            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 hover:border-neon-blue/60 backdrop-blur-xl text-white font-bold text-xs sm:text-sm uppercase tracking-[0.2em] transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.4)] hover:shadow-[0_0_30px_rgba(0,243,255,0.2)] cursor-pointer"
                        >
                            <span>
                                {showAllProjects
                                    ? 'Show Less Projects'
                                    : `Show More Projects (+${remainingCount})`}
                            </span>
                            {showAllProjects ? (
                                <ChevronUp
                                    size={18}
                                    className="text-neon-blue group-hover:-translate-y-0.5 transition-transform"
                                />
                            ) : (
                                <ChevronDown
                                    size={18}
                                    className="text-neon-blue group-hover:translate-y-0.5 transition-transform"
                                />
                            )}
                        </button>
                    </motion.div>
                )}

                {/* GitHub Contribution Calendar */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    className="mt-14 sm:mt-16 md:mt-20 p-4 sm:p-8 bg-[#050505]/80 backdrop-blur-md border border-white/10 rounded-2xl sm:rounded-[2rem] flex flex-col items-center justify-center relative overflow-hidden group shadow-[0_10px_30px_-10px_rgba(0,243,255,0.05)] hover:border-neon-blue/40 transition-all duration-500 w-full min-w-0 max-w-full"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 via-transparent to-neon-purple/5 opacity-50 group-hover:opacity-100 transition-opacity duration-700" />

                    <div className="flex items-center gap-3 mb-6 sm:mb-8 w-full justify-center relative z-10 min-w-0">
                        <Github
                            className="text-white group-hover:text-neon-blue transition-colors duration-500 shrink-0"
                            size={26}
                        />
                        <h3 className="text-lg sm:text-2xl lg:text-3xl font-black text-white tracking-tight uppercase text-center">
                            Open Source{' '}
                            <span className="text-neon-blue italic pr-1 sm:pr-2">
                                Progress
                            </span>
                        </h3>
                    </div>

                    <div className="w-full min-w-0 max-w-full overflow-hidden flex flex-col items-center justify-center relative z-10 gap-5 sm:gap-6">
                        {/* Year Selector UI */}
                        <div className="flex flex-wrap items-center justify-center gap-2 lg:gap-4 p-1.5 rounded-2xl bg-black/40 border border-white/5 backdrop-blur-md">
                            <CalendarIcon
                                size={16}
                                className="text-gray-500 mx-2"
                            />
                            {[2023, 2024, 2025, 2026].map((year) => (
                                <button
                                    key={year}
                                    type="button"
                                    onClick={() => setGithubYear(year)}
                                    className={`px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                                        githubYear === year
                                            ? 'bg-neon-blue text-black shadow-[0_0_15px_rgba(0,243,255,0.4)]'
                                            : 'text-gray-400 hover:text-white hover:bg-white/5'
                                    }`}
                                >
                                    {year}
                                </button>
                            ))}
                        </div>

                        <div className="p-2 sm:p-4 md:p-6 rounded-2xl bg-black/60 border border-white/5 w-full overflow-x-auto flex justify-center custom-scrollbar relative">
                            <div className="min-w-max">
                                <GitHubCalendar
                                    username={GITHUB_USERNAME}
                                    year={githubYear}
                                    colorScheme="dark"
                                    blockSize={14}
                                    blockMargin={6}
                                    fontSize={12}
                                    renderBlock={(block, activity) =>
                                        React.cloneElement(block, {
                                            'data-tooltip-id': 'github-tooltip',
                                            'data-tooltip-content': `${activity.count} contribution${activity.count !== 1 ? 's' : ''} on ${activity.date}`,
                                        })
                                    }
                                    theme={{
                                        dark: [
                                            '#161b22',
                                            '#0e4429',
                                            '#006d32',
                                            '#26a641',
                                            '#39d353',
                                        ],
                                    }}
                                />
                                <Tooltip
                                    id="github-tooltip"
                                    style={{
                                        backgroundColor: '#1a1a2e',
                                        color: '#00f3ff',
                                        borderRadius: '10px',
                                        fontSize: '12px',
                                        fontWeight: 'bold',
                                        border: '1px solid rgba(0,243,255,0.2)',
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* GitHub Profile Repositories Link */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 'some' }}
                    className="mt-10 sm:mt-14 flex justify-center"
                >
                    <a
                        href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative inline-flex items-center justify-center gap-2.5 sm:gap-3 px-5 sm:px-10 py-3.5 sm:py-5 bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-2xl hover:border-neon-blue/50 transition-all no-underline text-center max-w-full"
                    >
                        <Github
                            size={18}
                            className="relative z-10 text-neon-blue shrink-0"
                        />
                        <span className="relative z-10 font-black text-[11px] sm:text-sm uppercase tracking-[0.12em] sm:tracking-[0.2em] text-gray-300 group-hover:text-white transition-colors">
                            Explore All Repositories on GitHub
                        </span>
                        <ArrowUpRight
                            size={18}
                            className="relative z-10 text-gray-400 group-hover:text-neon-blue group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                        />
                        <div className="absolute inset-0 bg-neon-blue/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                    </a>
                </motion.div>
            </div>
        </section>
    )
}

export default Projects
