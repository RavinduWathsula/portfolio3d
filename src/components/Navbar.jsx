import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMenu, FiX, FiDownload } from 'react-icons/fi'

const NAV_ITEMS = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
]

const SOCIAL_LINKS = [
    {
        name: 'GitHub',
        href: 'https://github.com/RavinduWathsula',
        icon: FiGithub,
    },
    {
        name: 'LinkedIn',
        href: 'https://www.linkedin.com/in/ravindu-wathsula-75265333a',
        icon: FiLinkedin,
    },
]

const Navbar = () => {
    const [activeSection, setActiveSection] = useState('home')
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '-35% 0px -55% 0px',
            threshold: 0,
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id)
                }
            })
        }, observerOptions)

        NAV_ITEMS.forEach(({ id }) => {
            const element = document.getElementById(id)
            if (element) observer.observe(element)
        })

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 24)
            if (window.scrollY < 100) {
                setActiveSection('home')
            } else if (
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 60
            ) {
                setActiveSection('contact')
            }
        }

        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setIsMenuOpen(false)
            }
        }

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setIsMenuOpen(false)
            }
        }

        handleScroll()
        window.addEventListener('scroll', handleScroll, { passive: true })
        window.addEventListener('resize', handleResize)
        window.addEventListener('keydown', handleKeyDown)

        return () => {
            observer.disconnect()
            window.removeEventListener('scroll', handleScroll)
            window.removeEventListener('resize', handleResize)
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [])

    const handleNavClick = (id) => {
        setActiveSection(id)
        setIsMenuOpen(false)
    }

    return (
        <motion.header
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-4 md:pt-5 pointer-events-none"
        >
            <nav
                aria-label="Primary Navigation"
                className="pointer-events-auto mx-auto max-w-6xl relative"
            >
                <div
                    className={`flex items-center justify-between gap-3 px-4 py-2.5 lg:px-5 lg:py-2 rounded-2xl lg:rounded-full border transition-all duration-300 ${
                        isScrolled
                            ? 'bg-[#070b14]/85 backdrop-blur-2xl border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.6),0_0_24px_rgba(0,243,255,0.08)]'
                            : 'bg-[#070b14]/65 backdrop-blur-xl border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
                    }`}
                >
                    {/* Brand Mark */}
                    <a
                        href="#home"
                        onClick={() => handleNavClick('home')}
                        className="flex items-center gap-2.5 shrink-0 group no-underline"
                    >
                        <span className="w-8 h-8 rounded-full bg-gradient-to-br from-neon-blue/25 to-neon-purple/25 border border-neon-blue/40 flex items-center justify-center text-xs font-black tracking-tight text-white group-hover:border-neon-blue group-hover:shadow-[0_0_15px_rgba(0,243,255,0.35)] transition-all">
                            RW
                        </span>
                        <span className="inline-block lg:hidden xl:inline-block text-sm font-bold tracking-tight text-white/90 group-hover:text-neon-blue transition-colors">
                            Ravindu<span className="text-neon-blue">.</span>
                        </span>
                    </a>

                    {/* Desktop Navigation Links */}
                    <ul className="hidden lg:flex items-center gap-1 list-none m-0 p-0">
                        {NAV_ITEMS.map(({ id, label }) => {
                            const isActive = activeSection === id
                            return (
                                <li key={id} className="relative">
                                    <a
                                        href={`#${id}`}
                                        onClick={() => handleNavClick(id)}
                                        className={`relative z-10 block px-3.5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap no-underline transition-colors duration-200 ${
                                            isActive
                                                ? 'text-slate-950 font-bold'
                                                : 'text-gray-300 hover:text-white'
                                        }`}
                                    >
                                        {label}
                                        {isActive && (
                                            <motion.span
                                                layoutId="nav-highlight"
                                                className="absolute inset-0 rounded-full bg-gradient-to-r from-neon-blue to-cyan-300 -z-10 shadow-[0_0_18px_rgba(0,243,255,0.45)]"
                                                transition={{
                                                    type: 'spring',
                                                    stiffness: 380,
                                                    damping: 30,
                                                }}
                                            />
                                        )}
                                    </a>
                                </li>
                            )
                        })}
                    </ul>

                    {/* Desktop Actions: Socials & Resume */}
                    <div className="hidden lg:flex items-center gap-2 shrink-0">
                        <span className="h-5 w-px bg-white/10 mr-1" aria-hidden="true" />
                        {SOCIAL_LINKS.map((social) => {
                            const Icon = social.icon
                            return (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.name}
                                    className="w-9 h-9 rounded-full flex items-center justify-center text-gray-300 hover:text-neon-blue bg-white/[0.03] hover:bg-white/10 border border-white/10 hover:border-neon-blue/40 transition-all duration-200"
                                >
                                    <Icon size={16} />
                                </a>
                            )
                        })}
                        <a
                            href="/assets/cv.txt"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-1 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-neon-blue/20 to-neon-purple/25 border border-neon-blue/40 hover:border-neon-blue hover:from-neon-blue hover:to-neon-purple hover:text-slate-950 transition-all duration-300 shadow-[0_0_15px_rgba(0,243,255,0.15)] hover:shadow-[0_0_24px_rgba(0,243,255,0.45)] whitespace-nowrap no-underline"
                        >
                            <FiDownload size={14} />
                            <span>Resume</span>
                        </a>
                    </div>

                    {/* Mobile / Tablet Controls */}
                    <div className="flex lg:hidden items-center gap-2">
                        <a
                            href="/assets/cv.txt"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-neon-blue/20 to-neon-purple/25 border border-neon-blue/40 hover:border-neon-blue transition-all no-underline"
                        >
                            <FiDownload size={13} />
                            <span>CV</span>
                        </a>
                        <button
                            type="button"
                            onClick={() => setIsMenuOpen((prev) => !prev)}
                            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                            aria-expanded={isMenuOpen}
                            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:text-neon-blue hover:border-neon-blue/40 transition-colors cursor-pointer"
                        >
                            {isMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
                        </button>
                    </div>
                </div>

                {/* Mobile / Tablet Dropdown Menu */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -12, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -12, scale: 0.98 }}
                            transition={{ duration: 0.2, ease: 'easeOut' }}
                            className="mt-3 lg:hidden rounded-2xl bg-[#070b14]/95 backdrop-blur-2xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.7)] p-4 overflow-hidden"
                        >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                {NAV_ITEMS.map(({ id, label }) => {
                                    const isActive = activeSection === id
                                    return (
                                        <a
                                            key={id}
                                            href={`#${id}`}
                                            onClick={() => handleNavClick(id)}
                                            className={`px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider no-underline border transition-all flex items-center justify-between ${
                                                isActive
                                                    ? 'bg-neon-blue/15 text-neon-blue border-neon-blue/40 shadow-[0_0_15px_rgba(0,243,255,0.12)]'
                                                    : 'bg-white/[0.02] text-gray-300 border-transparent hover:bg-white/[0.06] hover:text-white'
                                            }`}
                                        >
                                            <span>{label}</span>
                                            {isActive && (
                                                <span className="w-1.5 h-1.5 rounded-full bg-neon-blue shadow-[0_0_8px_#00f3ff]" />
                                            )}
                                        </a>
                                    )
                                })}
                            </div>

                            <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2.5">
                                    {SOCIAL_LINKS.map((social) => {
                                        const Icon = social.icon
                                        return (
                                            <a
                                                key={social.name}
                                                href={social.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={social.name}
                                                className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-300 hover:text-neon-blue bg-white/5 border border-white/10 hover:border-neon-blue/40 transition-colors"
                                            >
                                                <Icon size={18} />
                                            </a>
                                        )
                                    })}
                                </div>
                                <a
                                    href="/assets/cv.txt"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-950 bg-gradient-to-r from-neon-blue to-neon-purple shadow-[0_0_20px_rgba(0,243,255,0.3)] no-underline"
                                >
                                    <FiDownload size={15} />
                                    <span>View Resume</span>
                                </a>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </motion.header>
    )
}

export default Navbar
