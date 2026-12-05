import { ArrowRight, ArrowUp, Github, Linkedin, Mail } from 'lucide-react'

const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
]

const socialLinks = [
    { label: 'GitHub', href: 'https://github.com/RavinduWathsula', icon: Github },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ravindu-wathsula-75265333a', icon: Linkedin },
    { label: 'Email', href: 'mailto:rvwathsula@gmail.com', icon: Mail },
]

const Footer = () => (
    <footer className="relative z-10 overflow-hidden border-t border-white/10 bg-[#050812]/95 px-4 pb-6 pt-12 backdrop-blur-xl sm:px-6 sm:pt-16">
        <div className="pointer-events-none absolute left-1/2 top-0 h-48 w-[min(80vw,42rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-blue/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
            <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-[1.4fr_0.8fr_0.8fr] md:gap-8 md:pb-12">
                <div className="max-w-md">
                    <a href="#home" className="inline-flex items-center gap-2 text-xl font-black tracking-tight text-white transition-colors hover:text-neon-blue">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-neon-blue/30 bg-neon-blue/10 text-sm text-neon-blue">RW</span>
                        Ravindu Wathsula
                    </a>
                    <p className="mt-4 text-sm leading-6 text-gray-400">
                        Full-stack developer creating thoughtful digital products with modern web technologies and immersive 3D.
                    </p>
                    <a href="mailto:rvwathsula@gmail.com" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-gray-300 transition-colors hover:text-neon-blue">
                        <Mail size={15} aria-hidden="true" />
                        rvwathsula@gmail.com
                    </a>
                </div>

                <nav aria-label="Footer navigation">
                    <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">Explore</h2>
                    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3 md:flex-col md:gap-3">
                        {navLinks.map(({ label, href }) => (
                            <li key={label}>
                                <a href={href} className="text-sm text-gray-300 transition-colors hover:text-neon-blue">{label}</a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div>
                    <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">Connect</h2>
                    <div className="mt-4 flex gap-3">
                        {socialLinks.map(({ label, href, icon: Icon }) => (
                            <a
                                key={label}
                                href={href}
                                aria-label={label}
                                target={href.startsWith('http') ? '_blank' : undefined}
                                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-gray-300 transition-all hover:border-neon-blue/40 hover:bg-neon-blue/10 hover:text-neon-blue"
                            >
                                <Icon size={18} aria-hidden="true" />
                            </a>
                        ))}
                    </div>
                    <a href="#contact" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-neon-blue transition-colors hover:text-white">
                        Let's work together <ArrowRight size={14} aria-hidden="true" />
                    </a>
                </div>
            </div>

            <div className="flex flex-col gap-3 pt-5 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between">
                <p>&copy; {new Date().getFullYear()} Ravindu Wathsula. All rights reserved.</p>
                <a href="#home" className="inline-flex items-center gap-2 transition-colors hover:text-neon-blue">
                    Back to top <ArrowUp size={14} aria-hidden="true" />
                </a>
            </div>
        </div>
    </footer>
)

export default Footer
