import { motion, useTransform, useSpring, useMotionValue } from 'framer-motion'
import {
    GraduationCap,
    Award,
    Sparkles,
    Target,
    Zap,
    Waves,
    Cpu,
    Binary,
    MapPin,
} from 'lucide-react'
import { useRef } from 'react'

const BIO_PARAGRAPHS = [
    'I’m Ravindu Wathsula, a BSc (Hons) Computer Science undergraduate at General Sir John Kotelawala Defence University (KDU) and a Full Stack Software Engineering alumnus of IJSE, Sri Lanka.',
    'I specialize in architecting end to end digital products combining modern React, TypeScript, and Three.js interfaces with reliable Node.js, Express, Python, and SQL backends.',
    'From enterprise retail POS and hospital channeling systems to hostel automation and YOLOv8-powered smart mobile apps, I turn complex requirements into fast, secure, real-world software.',
    'My engineering focus centers on clean modular architecture, role-based security, and intuitive motion design so every application feels both dependable under the hood and effortless for the user.',
]

const StatItem = ({ icon: Icon, value, label, color, glowColor }) => (
    <div className="flex items-center gap-3 sm:gap-5 group cursor-default min-w-0">
        <div className="relative flex-shrink-0">
            <div
                className={`absolute inset-0 bg-${glowColor === 'neon-blue'
                        ? 'color-neon-blue'
                        : glowColor === 'neon-purple'
                            ? 'color-neon-purple'
                            : 'amber-400'
                    }/30 blur-2xl rounded-full animate-glow-pulse`}
            />

            <div
                className={`p-2.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/[0.02] border border-white/5 group-hover:border-${glowColor}/40 transition-all duration-700 shadow-2xl relative z-10 overflow-hidden`}
            >
                <div
                    className={`absolute inset-0 bg-gradient-to-br from-${glowColor}/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
                />
                <Icon
                    className={`text-${color} group-hover:scale-125 group-hover:rotate-12 transition-all duration-700 relative z-10`}
                    size={18}
                />
            </div>
        </div>
        <div className="flex flex-col min-w-0">
            <span
                className={`text-xl sm:text-3xl font-black text-white leading-none tracking-tight group-hover:text-${color} transition-colors duration-500`}
            >
                {value}
            </span>
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.18em] text-gray-500 mt-1 sm:mt-1.5">
                {label}
            </span>
        </div>
    </div>
)

const HolographicCard = ({ rotateX, rotateY }) => {
    return (
        <motion.div
            style={{ rotateX, rotateY, perspective: 1000, transformStyle: 'preserve-3d' }}
            className="relative group p-1 w-full max-w-[440px]"
        >
            {/* Multi-layered Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 via-neon-purple/20 to-neon-blue/20 blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />

            <div className="relative bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl sm:rounded-[2rem] p-5 sm:p-8 overflow-hidden h-full shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                {/* Modern Grid Overlay */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_2px_2px,rgba(255,255,255,0.05)_1px,transparent_0)] bg-[size:24px_24px] pointer-events-none" />

                {/* Advanced Shimmer */}
                <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.1] to-transparent -translate-x-full group-hover:animate-shimmer transition-transform"
                    style={{ skewX: -20 }}
                />

                <div className="relative z-10 space-y-6" style={{ transform: 'translateZ(50px)' }}>
                    <div className="flex justify-between items-start">
                        <motion.div
                            whileHover={{ rotate: [0, -10, 10, 0] }}
                            className="p-3.5 rounded-2xl bg-black border border-white/10 shadow-[0_0_30px_rgba(168,85,247,0.15)] group-hover:shadow-neon-purple/20 transition-all duration-700"
                        >
                            <GraduationCap className="text-neon-purple" size={28} />
                        </motion.div>
                        <Cpu
                            className="text-white/5 group-hover:text-white/20 transition-colors duration-700 animate-spin-slow"
                            size={60}
                            strokeWidth={0.5}
                        />
                    </div>

                    <div className="space-y-3">
                        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-neon-purple flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-neon-purple animate-ping" />
                            Developer Identity
                        </span>
                        <h4 className="text-2xl sm:text-3xl font-black text-white leading-tight tracking-tight">
                            Ravindu Wathsula <br />
                            <span className="text-neon-blue text-lg sm:text-xl font-bold inline-block mt-1">
                                CS Undergraduate &amp; Engineer
                            </span>
                        </h4>
                        <p className="text-xs text-gray-400 leading-relaxed">
                            Turning bold ideas into clean, reliable digital systems—from enterprise POS and healthcare platforms to AI-powered mobile apps.
                        </p>
                    </div>

                    <div className="space-y-2.5 pt-2 border-t border-white/5 text-xs">
                        <div className="flex items-center justify-between gap-3">
                            <span className="text-gray-500 uppercase tracking-wider font-semibold">University</span>
                            <span className="text-white/90 font-semibold text-right">KDU (BSc Hons CS)</span>
                        </div>
                        <div className="flex items-center justify-between gap-3">
                            <span className="text-gray-500 uppercase tracking-wider font-semibold">Engineering</span>
                            <span className="text-white/90 font-semibold text-right">IJSE Full-Stack Alumni</span>
                        </div>
                        <div className="flex items-center justify-between gap-3">
                            <span className="text-gray-500 uppercase tracking-wider font-semibold">Location</span>
                            <span className="inline-flex items-center gap-1 text-neon-blue font-semibold">
                                <MapPin size={12} />
                                Sri Lanka
                            </span>
                        </div>
                    </div>

                    <div className="pt-4 flex items-center justify-between border-t border-white/5">
                        <div className="flex items-center gap-2.5">
                            <div className="w-2 h-2 rounded-full bg-status-green shadow-[0_0_10px_#10b981] animate-pulse" />
                            <span className="text-[10px] font-bold text-white uppercase tracking-[0.22em]">
                                Ready for Impact
                            </span>
                        </div>
                        <Binary className="text-white/15" size={16} />
                    </div>
                </div>
            </div>
        </motion.div>
    )
}

const About = () => {
    const containerRef = useRef(null)

    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)
    const smoothMouseX = useSpring(mouseX, { stiffness: 50, damping: 20 })
    const smoothMouseY = useSpring(mouseY, { stiffness: 50, damping: 20 })

    const rotateX = useTransform(smoothMouseY, [-400, 400], [10, -10])
    const rotateY = useTransform(smoothMouseX, [-400, 400], [-10, 10])

    const handleMouseMove = (e) => {
        if (!containerRef.current || window.innerWidth < 1024) return
        const rect = containerRef.current.getBoundingClientRect()
        const x = e.clientX - (rect.left + rect.width / 2)
        const y = e.clientY - (rect.top + rect.height / 2)
        mouseX.set(x)
        mouseY.set(y)
    }

    return (
        <section
            id="about"
            ref={containerRef}
            onMouseMove={handleMouseMove}
            className="min-h-screen py-16 md:py-28 relative flex items-center justify-center overflow-x-clip bg-transparent selection:bg-neon-blue/30"
            style={{ perspective: '1500px' }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 w-full">
                <div className="flex flex-col space-y-10 sm:space-y-14 lg:space-y-18">
                    {/* Fluid 3D Heading */}
                    <motion.div
                        style={{ rotateX, rotateY }}
                        className="text-center lg:text-left"
                    >
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 'some' }}
                            className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md mb-5 sm:mb-6"
                        >
                            <Zap className="text-neon-blue animate-pulse" size={14} />
                            <span className="text-[11px] font-bold uppercase tracking-[0.22em] sm:tracking-[0.25em] text-neon-blue">
                                About Me &amp; Vision
                            </span>
                        </motion.div>

                        <h2 className="text-[clamp(2rem,8.5vw,4.5rem)] font-black text-white leading-[1.02] tracking-tight drop-shadow-[0_20px_80px_rgba(0,0,0,0.8)] pb-2 overflow-visible">
                            CRAFTING DIGITAL <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-white to-neon-purple italic animate-gradient-flow bg-[length:200%_auto] inline-block py-1 pr-3">
                                EXCELLENCE&nbsp;
                            </span>
                        </h2>
                    </motion.div>

                    {/* Professional About Captions & Holographic Card Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-14 items-center">
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 'some' }}
                            transition={{ duration: 0.6 }}
                            className="lg:col-span-12 xl:col-span-7 space-y-6"
                        >
                            <div className="space-y-4">
                                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-snug tracking-tight">
                                    Where <span className="text-neon-blue">engineering precision</span> meets creative innovation.
                                </h3>
                                <div className="h-1 w-24 sm:w-28 bg-gradient-to-r from-neon-blue via-neon-purple to-transparent rounded-full" />
                            </div>

                            <div className="space-y-4 max-w-2xl">
                                {BIO_PARAGRAPHS.map((paragraph, idx) => (
                                    <p
                                        key={idx}
                                        className="text-sm sm:text-base md:text-[17px] text-gray-300/95 leading-relaxed font-normal"
                                    >
                                        {paragraph}
                                    </p>
                                ))}
                            </div>

                            <blockquote className="max-w-2xl border-l-2 border-neon-blue/60 pl-4 sm:pl-5 py-1 text-xs sm:text-sm text-gray-400 italic leading-relaxed">
                                “Focused on shipping clean, scalable full-stack software, intelligent AI workflows, and responsive 3D web experiences built with purpose.”
                            </blockquote>
                        </motion.div>

                        <div className="lg:col-span-12 xl:col-span-5 flex justify-center xl:justify-end">
                            <HolographicCard rotateX={rotateX} rotateY={rotateY} />
                        </div>
                    </div>

                    {/* Stats Row */}
                    <div className="pt-10 sm:pt-12 md:pt-14 border-t border-white/10">
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 'some' }}
                            className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-10 px-1 sm:px-2"
                        >
                            <StatItem
                                icon={Award}
                                value="2+"
                                label="Years Coding"
                                color="neon-blue"
                                glowColor="neon-blue"
                            />
                            <StatItem
                                icon={Sparkles}
                                value="7+"
                                label="GitHub Projects"
                                color="neon-purple"
                                glowColor="neon-purple"
                            />
                            <StatItem
                                icon={Target}
                                value="5+"
                                label="Certificates"
                                color="amber-400"
                                glowColor="amber-400"
                            />

                            <div className="flex items-center gap-4 group cursor-pointer lg:justify-end">
                                <div className="text-left lg:text-right">
                                    <div className="text-[11px] font-bold text-white uppercase tracking-[0.2em] mb-1">
                                        Always Evolving
                                    </div>
                                    <div className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                                        Full-Stack • AI • 3D
                                    </div>
                                </div>
                                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-neon-blue group-hover:bg-neon-blue/5 transition-all duration-500 flex-shrink-0">
                                    <Waves
                                        className="text-gray-500 group-hover:text-neon-blue group-hover:rotate-180 transition-all duration-700"
                                        size={20}
                                    />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
