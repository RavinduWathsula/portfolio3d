import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, ArrowRight, Mail, Sparkles } from 'lucide-react'

const ROTATING_TITLES = ['SOFTWARE ENGINEER', 'FULL-STACK DEVELOPER', 'MOBILE APP DEVELOPER', 'SYSTEM UI/UX BUILDER'
];

const Hero = () => {
    const [titleIndex, setTitleIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setTitleIndex((prev) => (prev + 1) % ROTATING_TITLES.length)
        }, 2600)
        return () => clearInterval(interval)
    }, [])

    const buttonVariants = {
        rest: { scale: 1, y: 0 },
        hover: {
            scale: 1.03,
            y: -2,
            transition: { type: 'spring', stiffness: 400, damping: 15 },
        },
        tap: {
            scale: 0.98,
            y: 0,
        },
    }

    return (
        <section
            id="home"
            className="min-h-screen flex items-center justify-center pt-28 pb-16 md:pt-28 md:pb-20"
        >
            <div className="max-w-container px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
                {/* Left Side: Profile Picture with Inside Caption */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="lg:col-span-5 relative group flex justify-center lg:justify-end order-2 lg:order-1 min-w-0"
                >
                    <div className="relative w-60 h-64 sm:w-72 sm:h-76 md:w-80 md:h-84 lg:w-[330px] lg:h-[360px] xl:w-[360px] xl:h-[390px] max-w-[85vw]">
                        {/* Ambient Glow & Framing */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-neon-blue/25 via-transparent to-neon-purple/25 rounded-3xl blur-2xl opacity-50 group-hover:opacity-80 transition-opacity duration-500" />
                        <div className="absolute inset-0 border-2 border-neon-blue/30 rounded-3xl -rotate-3 group-hover:rotate-0 transition-transform duration-500" />
                        <div className="absolute inset-0 border-2 border-white/10 rounded-3xl rotate-2 group-hover:rotate-0 transition-transform duration-500 delay-75" />

                        {/* Image Container */}
                        <div className="relative w-full h-full rounded-3xl overflow-hidden glass border border-white/20 shadow-2xl">
                            <img
                                src="/Gemini_Generated_Image_xcdyuhxcdyuhxcdy.png"
                                alt="Ravindu Wathsula Profile"
                                className="w-full h-full object-cover transition-transform duration-700 scale-[1.02] group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#040711] via-[#040711]/25 to-transparent pointer-events-none" />

                            {/* Top-left subtle availability chip inside frame */}
                            <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#060a14]/75 backdrop-blur-md border border-white/15 z-10">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse" />
                                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-200">
                                    Available
                                </span>
                            </div>


                        </div>

                        {/* Academic Credential Badge */}
                        <div className="absolute -top-3.5 -right-3.5 px-3.5 py-2.5 bg-[#070b14]/90 border border-white/15 rounded-2xl flex items-center justify-center backdrop-blur-xl shadow-[0_12px_30px_rgba(0,0,0,0.6)] z-20 group-hover:border-neon-blue/40 transition-colors">
                            <div className="text-center">
                                <p className="text-sm sm:text-base font-bold text-neon-blue tracking-tight leading-none">
                                    🎓 KDU
                                </p>
                                <p className="mt-1 text-[9px] font-semibold uppercase tracking-widest text-gray-300">
                                    CS Undergrad
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Right Side: Hero Content */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="lg:col-span-7 text-center lg:text-left order-1 lg:order-2 min-w-0"
                >
                    {/* Professional Status Pill */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md mb-6 shadow-inner"
                    >
                        <span className="w-2 h-2 rounded-full bg-neon-blue shadow-[0_0_10px_#00f3ff] animate-pulse" />
                        <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-gray-300">
                            Software Engineer • Full-Stack &amp; 3D Web
                        </span>
                    </motion.div>

                    {/* Headline with Rotating 3D Word Switch */}
                    <div className="mb-5">
                        <motion.h1
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4rem] font-black tracking-tight leading-[1.04] text-white"
                        >
                            THE FUTURE <br />
                            <span
                                className="inline-block relative overflow-hidden align-bottom min-h-[1.18em]"
                                style={{ perspective: '900px' }}
                            >
                                <AnimatePresence mode="wait">
                                    <motion.span
                                        key={ROTATING_TITLES[titleIndex]}
                                        initial={{ opacity: 0, y: 24, rotateX: -65 }}
                                        animate={{ opacity: 1, y: 0, rotateX: 0 }}
                                        exit={{ opacity: 0, y: -24, rotateX: 65 }}
                                        transition={{
                                            duration: 0.45,
                                            ease: [0.16, 1, 0.3, 1],
                                        }}
                                        className="inline-block pr-3 sm:pr-4 pb-1 text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-white to-neon-purple italic animate-gradient-flow bg-[length:200%_auto] drop-shadow-[0_0_24px_rgba(0,243,255,0.28)]"
                                        style={{ transformOrigin: '50% 50%' }}
                                    >
                                        {ROTATING_TITLES[titleIndex]}
                                    </motion.span>
                                </AnimatePresence>
                            </span>
                        </motion.h1>
                    </div>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.7, delay: 0.35 }}
                        className="text-sm sm:text-base md:text-lg text-gray-400 max-w-xl mx-auto lg:mx-0 mb-8 md:mb-10 leading-relaxed font-normal"
                    >
                        Software Engineer crafting{' '}
                        <span className="text-white font-semibold border-b border-neon-blue/40 pb-0.5">
                            high-end digital experiences
                        </span>
                        . Merging clean architecture, AI intelligence, and creative 3D web design to build products that stand out.
                    </motion.p>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3.5 sm:gap-4">
                        <motion.a
                            href="#projects"
                            variants={buttonVariants}
                            initial="rest"
                            whileHover="hover"
                            whileTap="tap"
                            className="group relative w-full sm:w-auto px-7 py-3.5 rounded-full bg-gradient-to-r from-neon-blue via-cyan-300 to-neon-purple text-slate-950 font-bold text-sm md:text-base tracking-wide no-underline flex items-center justify-center gap-2.5 overflow-hidden shadow-[0_0_25px_rgba(0,243,255,0.3)] hover:shadow-[0_0_40px_rgba(0,243,255,0.5)] transition-shadow"
                        >
                            <span className="relative z-10">View Projects</span>
                            <ArrowRight
                                size={18}
                                className="relative z-10 group-hover:translate-x-1 transition-transform duration-200"
                            />
                            <span className="absolute inset-0 bg-white/25 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />
                        </motion.a>

                        <motion.a
                            href="#contact"
                            variants={buttonVariants}
                            initial="rest"
                            whileHover="hover"
                            whileTap="tap"
                            className="group w-full sm:w-auto px-7 py-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/15 hover:border-neon-blue/60 backdrop-blur-md text-white font-semibold text-sm md:text-base tracking-wide no-underline flex items-center justify-center gap-2.5 transition-all shadow-[0_8px_24px_rgba(0,0,0,0.3)]"
                        >
                            <Mail
                                size={17}
                                className="text-neon-blue group-hover:scale-110 transition-transform duration-200"
                            />
                            <span>Get in Touch</span>
                        </motion.a>

                        <motion.a
                            href="/assets/cv.txt"
                            download="Ravindu_Wathsula_CV.txt"
                            variants={buttonVariants}
                            initial="rest"
                            whileHover="hover"
                            whileTap="tap"
                            className="group w-full sm:w-auto px-6 py-3.5 rounded-full bg-white/[0.02] hover:bg-neon-purple/10 border border-white/10 hover:border-neon-purple/50 backdrop-blur-md text-gray-300 hover:text-white font-semibold text-sm md:text-base tracking-wide no-underline flex items-center justify-center gap-2 transition-all"
                        >
                            <Download
                                size={17}
                                className="text-neon-purple group-hover:translate-y-0.5 transition-transform duration-200"
                            />
                            <span>Resume</span>
                        </motion.a>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default Hero
