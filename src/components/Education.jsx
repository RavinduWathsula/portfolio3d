import { motion, useScroll, useSpring } from 'framer-motion'
import { useRef, useState } from 'react'
import { GraduationCap, School, Cpu, Binary } from 'lucide-react'

// Card component handles its own internal tilt, background is global

const EducationCard = ({ item, index }) => {
    const cardRef = useRef(null)
    const [rotateX, setRotateX] = useState(0)
    const [rotateY, setRotateY] = useState(0)
    const [isHovered, setIsHovered] = useState(false)
    const [imageError, setImageError] = useState(false)
    const isEven = index % 2 === 0

    const handleMouseMove = (e) => {
        if (!cardRef.current) return
        const rect = cardRef.current.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        const centerX = rect.width / 2
        const centerY = rect.height / 2
        setRotateX((y - centerY) / 10)
        setRotateY(-(x - centerX) / 10)
    }

    const handleMouseLeave = () => {
        setRotateX(0)
        setRotateY(0)
        setIsHovered(false)
    }

    return (
        <div className={`flex flex-col md:flex-row w-full items-center ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} relative gap-12 md:gap-0`}>
            {/* Card Half */}
            <div className="w-full md:w-1/2 min-w-0 flex justify-center md:px-8 lg:px-14 relative">
                <motion.div
                    ref={cardRef}
                    onMouseMove={(e) => {
                        if (window.innerWidth >= 1024) handleMouseMove(e)
                    }}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={handleMouseLeave}
                    whileTap={{ scale: 0.98, rotateX: 0, rotateY: 0 }}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                        rotateX,
                        rotateY,
                        perspective: 1000,
                        transformStyle: "preserve-3d"
                    }}
                    className="relative w-full max-w-2xl group cursor-pointer"
                >
                    {/* Interactive Glow Pulse on Click/Hover */}
                    <motion.div
                        animate={isHovered ? { opacity: [0.3, 0.6, 0.3] } : { opacity: 0 }}
                        className="absolute -inset-4 bg-gradient-to-r from-neon-blue/30 to-neon-purple/30 blur-2xl rounded-[3rem] transition-opacity duration-1000"
                    />

                    <div className="relative bg-[#ffffff03] backdrop-blur-md border border-white/10 rounded-2xl sm:rounded-[2rem] p-5 sm:p-8 shadow-2xl group-hover:border-neon-blue/40 transition-all duration-500 overflow-visible">
                        {/* Internal Digital Particles */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_2px_2px,rgba(0,243,255,0.05)_1px,transparent_0)] bg-[size:16px_16px] pointer-events-none" />

                        <div className="relative z-10 flex flex-col gap-6">
                            <div className="flex items-start justify-between gap-4 flex-wrap">
                                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center p-3 relative flex-shrink-0 overflow-hidden group-hover:shadow-[0_0_40px_rgba(0,243,255,0.3)] transition-all duration-700">
                                    <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                    {item.logo && !imageError ? (
                                        <img
                                            src={item.logo}
                                            alt={item.institution}
                                            onError={() => setImageError(true)}
                                            className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700"
                                        />
                                    ) : (
                                        <item.icon className="text-neon-blue group-hover:animate-pulse" size={32} />
                                    )}
                                </div>
                                <div className="text-right flex flex-col items-end min-w-0 flex-shrink">
                                    <span className="px-3.5 py-1.5 rounded-full bg-neon-blue/10 border border-neon-blue/20 text-[10px] font-bold text-neon-blue uppercase tracking-[0.18em] shadow-[0_0_15px_rgba(0,243,255,0.1)] text-right">
                                        {item.location}
                                    </span>
                                    <div className="text-xs font-bold text-white/50 mt-2.5 tracking-[0.22em]">{item.year}</div>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <h3 className="text-xl sm:text-2xl lg:text-[1.65rem] font-black text-white leading-snug tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-neon-blue group-hover:to-white transition-all duration-500">
                                    {item.title}
                                </h3>
                                <p className="text-[11px] font-bold text-neon-purple uppercase tracking-[0.22em]">{item.institution}</p>
                                <p className="text-gray-400 text-sm sm:text-base font-normal leading-relaxed border-l-2 border-neon-blue/25 pl-4" style={{ overflowWrap: 'break-word' }}>
                                    {item.description}
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2 pt-2 overflow-visible">
                                {item.tags.map((tag, tIndex) => (
                                    <span key={tIndex} className="text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 bg-white/5 rounded-lg border border-white/10 text-gray-400 group-hover:text-white group-hover:bg-neon-blue/10 group-hover:border-neon-blue/25 transition-all whitespace-nowrap">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Central Node Indicator */}
            <div className="absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-black border-2 border-neon-blue z-20 hidden md:flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-neon-blue shadow-[0_0_10px_#00f3ff]" />
                <div className="absolute inset-0 rounded-full bg-neon-blue/30 animate-ping" />
            </div>

            {/* Empty Half (for desktop spacing) */}
            <div className="hidden md:block w-1/2" />
        </div>
    )
}

const Education = () => {
    const containerRef = useRef(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    })

    const pathLength = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    })

    const education = [
        {
            title: "Secondary & Higher Secondary Education",
            institution: "Mahinda College",
            year: "2009 - 2022",
            location: "Galle, Sri Lanka",
            description: "Developed a strong foundation in physical sciences and leadership at one of Sri Lanka's most prestigious schools. Excelled in mathematics and physics streams.",
            icon: School,
            logo: "/assets/education/MahindaCollegeLogo.jpeg", // Using placeholder for now
            tags: ["Physical Science", "Mathematics", "Leadership"]
        },
        {
            title: "Comprehensive Software Engineering",
            institution: "IJSE - Institute of Software Engineering",
            year: "2024",
            location: "Panadura, Sri Lanka",
            description: "Completed an intensive, full stack software engineering program covering modern technologies and architectural patterns for enterprise grade applications.",
            icon: Cpu,
            logo: "/assets/education/1641292865022.jpg",
            tags: ["Full-Stack", "Java", "Spring Boot", "React", "Node.js"]
        },
        {
            title: "BSc (Hons) in Computer Science",
            institution: "General Sir John Kotelawala Defence University",
            year: "2024 - Present",
            location: "Ratmalana, Sri Lanka",
            description: "Pursuing rigorous academic excellence with a focus on advanced software paradigms, cybersecurity research, and AI driven innovations.",
            icon: GraduationCap,
            logo: "/assets/education/channels4_profile.jpg", // Using placeholder for now
            tags: ["AI & Machine Learning", "Cybersecurity", "Engineering"]
        }
    ]

    return (
        <section id="education" ref={containerRef} className="py-16 md:py-28 bg-transparent relative flex items-center justify-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 w-full">
                <div className="flex flex-col items-center mb-12 md:mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{ duration: 0.65 }}
                        className="text-center space-y-3 sm:space-y-4"
                    >
                        <span className="text-xs font-bold uppercase tracking-[0.25em] text-neon-blue animate-pulse">Lifetime Education</span>
                        <h2 className="text-[clamp(2rem,8.5vw,4.5rem)] font-black text-white leading-[1.02] tracking-tight overflow-visible pb-2">
                            ACADEMIC <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-white to-neon-purple italic animate-gradient-flow bg-[length:200%_auto] py-1 pr-3 inline-block">JOURNEY&nbsp;</span>
                        </h2>
                    </motion.div>
                </div>

                <div className="relative">
                    {/* Central Glowing Connection Path */}
                    <div className="absolute left-1/2 top-0 h-full w-[2px] bg-white/5 -translate-x-1/2 hidden md:block">
                        <motion.div
                            style={{ scaleY: pathLength, transformOrigin: "top" }}
                            className="w-full h-full bg-gradient-to-b from-neon-blue via-neon-purple to-neon-blue shadow-[0_0_30px_#00f3ff]"
                        />
                    </div>

                    <div className="space-y-8 md:space-y-14 relative">
                        {education.map((item, index) => (
                            <EducationCard key={index} item={item} index={index} />
                        ))}
                    </div>
                </div>

                {/* Final Interactive Node */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 'some' }}
                    className="flex justify-center mt-12 md:mt-16"
                >
                    <div className="relative group cursor-pointer">
                        <div className="p-6 rounded-full bg-black border border-white/10 shadow-[0_0_60px_rgba(0,243,255,0.15)] group-hover:border-neon-blue/50 transition-all duration-500">
                            <Binary className="text-neon-blue animate-pulse group-hover:rotate-180 transition-transform duration-700" size={28} />
                        </div>
                        <div className="absolute -inset-6 border border-neon-blue/20 rounded-full animate-ping opacity-10" />
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default Education
