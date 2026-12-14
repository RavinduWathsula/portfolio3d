import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FiMail, FiMapPin, FiLinkedin, FiGithub, FiSend, FiArrowRight } from 'react-icons/fi';
import { CheckCircle, AlertTriangle, MessageCircle, User, AtSign, Phone } from 'lucide-react';

/* ─── Animated Gradient Blob ─── */
const GradientBlob = ({ delay, position }) => (
    <motion.div
        className="absolute rounded-full blur-3xl opacity-10"
        style={{
            width: '300px',
            height: '300px',
            ...position,
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)'
        }}
        animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
            duration: 8,
            repeat: Infinity,
            delay,
            ease: 'easeInOut',
        }}
    />
);

/* ─── Modern Input Field ─── */
const ModernInput = ({ label, type = 'text', placeholder, value, onChange, icon: Icon, id, required = false }) => {
    const [isFocused, setIsFocused] = useState(false);

    return (
        <div className="relative">
            <label htmlFor={id} className="block text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-3 transition-colors">
                {label}{required && <span className="text-neon-blue ml-1">*</span>}
            </label>
            <motion.div
                className="relative"
                whileHover={{ scale: 1.01 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
                <div className={`relative flex items-center bg-[#ffffff02] backdrop-blur-xl border-2 rounded-xl overflow-hidden transition-all duration-300 ${isFocused ? 'border-neon-blue shadow-lg shadow-neon-blue/20' : 'border-white/10'}`}>
                    {Icon && <Icon size={18} className="absolute left-4 text-neon-blue/60" />}
                    
                    {type === 'textarea' ? (
                        <textarea
                            id={id}
                            rows="5"
                            required={required}
                            placeholder={placeholder}
                            value={value}
                            onChange={onChange}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setIsFocused(false)}
                            className={`w-full bg-transparent text-white placeholder-white/30 px-4 py-3 focus:outline-none text-base sm:text-sm font-medium resize-none wrap-break-word min-w-0 ${Icon ? 'pl-12' : ''}`}
                        />
                    ) : (
                        <input
                            id={id}
                            type={type}
                            required={required}
                            placeholder={placeholder}
                            value={value}
                            onChange={onChange}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setIsFocused(false)}
                            className={`w-full bg-transparent text-white placeholder-white/30 px-4 py-3 focus:outline-none text-base sm:text-sm font-medium wrap-break-word min-w-0 ${Icon ? 'pl-12' : ''}`}
                        />
                    )}
                </div>
            </motion.div>
        </div>
    );
};

/* ─── Contact Info Card ─── */
const InfoCard = ({ icon: IconComponent, title, value, href, index }) => {
    const Tag = href ? 'a' : 'div';
    const linkProps = href ? { href, target: '_blank', rel: 'noopener noreferrer' } : {};

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
        >
            <Tag
                {...linkProps}
                className="group relative p-5 rounded-xl border border-white/10 bg-[#080b14]/90 backdrop-blur-xl hover:border-neon-blue/40 transition-all duration-300 hover:shadow-lg hover:shadow-neon-blue/10 cursor-pointer block"
            >
                <div className="flex items-center gap-4">
                    <div className="shrink-0 w-12 h-12 rounded-lg bg-linear-to-br from-neon-blue/10 to-neon-purple/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        {IconComponent && <IconComponent size={20} className="text-neon-blue" />}
                    </div>
                    <div className="flex-1">
                        <p className="text-xs font-black text-gray-500 uppercase tracking-wide mb-1">
                            {title}
                        </p>
                        <p className="text-sm font-bold text-white group-hover:text-neon-blue transition-colors">
                            {value}
                        </p>
                    </div>
                    {href && <FiArrowRight size={16} className="text-gray-600 group-hover:text-neon-blue transition-colors" />}
                </div>
            </Tag>
        </motion.div>
    );
};

/* ═════════════════ EMAILJS CONFIGURATION ═════════════════ */
// Update these 3 IDs from https://dashboard.emailjs.com/admin (or set VITE_EMAILJS_* in .env)
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_eswgcme';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_mk6mvgd';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'Az3yrEgNFXaAUP61h';
const PERSONAL_EMAIL = 'rvwathsula@gmail.com';

/* ═════════════════ MAIN CONTACT COMPONENT ═════════════════ */
const Contact = () => {
    const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' });
    const [status, setStatus] = useState('idle'); // idle | sending | sent | error
    const [errorDetail, setErrorDetail] = useState('');

    const handleChange = (field) => (e) => {
        setFormData(prev => ({ ...prev, [field]: e.target.value }));
        if (status === 'error') {
            setStatus('idle');
            setErrorDetail('');
        }
    };

    const buildFormattedMessage = () => [
        `Customer Name: ${formData.name.trim()}`,
        `Phone Number: ${formData.phone.trim()}`,
        `Email: ${formData.email.trim() || 'Not provided'}`,
        '',
        'Message:',
        formData.message.trim(),
    ].join('\n');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name.trim() || !formData.phone.trim() || !formData.message.trim()) {
            return;
        }
        setStatus('sending');
        setErrorDetail('');

        const formattedMessage = buildFormattedMessage();

        try {
            await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                {
                    name: formData.name.trim(),
                    from_name: formData.name.trim(),
                    to_name: 'Ravindu Wathsula',
                    from_phone: formData.phone.trim(),
                    phone: formData.phone.trim(),
                    email: formData.email.trim() || PERSONAL_EMAIL,
                    from_email: formData.email.trim() || PERSONAL_EMAIL,
                    reply_to: formData.email.trim() || PERSONAL_EMAIL,
                    to_email: PERSONAL_EMAIL,
                    title: `Portfolio Inquiry from ${formData.name.trim()}`,
                    message: formattedMessage,
                },
                { publicKey: EMAILJS_PUBLIC_KEY }
            );

            setStatus('sent');
            setTimeout(() => {
                setStatus('idle');
                setFormData({ name: '', phone: '', email: '', message: '' });
            }, 3500);
        } catch (error) {
            console.error('EMAILJS ERROR:', error);
            const reason = error?.text || error?.message || 'Could not deliver via EmailJS.';
            setErrorDetail(reason);
            setStatus('error');
        }
    };

    const mailtoFallbackHref = `mailto:${PERSONAL_EMAIL}?subject=${encodeURIComponent(
        `Portfolio Contact from ${formData.name.trim() || 'Client'}`
    )}&body=${encodeURIComponent(buildFormattedMessage())}`;

    const contactCards = [
        { icon: FiMail, title: 'Email', value: 'rvwathsula@gmail.com', href: 'mailto:rvwathsula@gmail.com' },
        { icon: FiMapPin, title: 'Location', value: 'Sri Lanka' },
        { icon: FiLinkedin, title: 'LinkedIn', value: 'Ravindu Wathsula', href: 'https://www.linkedin.com/in/ravindu-wathsula-75265333a' },
        { icon: FiGithub, title: 'GitHub', value: 'RavinduWathsula', href: 'https://github.com/RavinduWathsula' },
    ];

    return (
        <section id="contact" className="py-16 md:py-28 bg-transparent flex items-center justify-center overflow-x-clip">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 w-full">

                {/* ── Section Header ── */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-10 sm:mb-12 md:mb-16 gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 'some' }}
                        className="space-y-4 w-full"
                    >
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 'some' }}
                            className="flex items-center gap-4"
                        >
                            <div className="w-10 h-px bg-neon-blue" />
                            <span className="text-xs font-bold uppercase tracking-[0.25em] text-neon-blue">Get in Touch</span>
                        </motion.div>
                        
                        <h2 className="text-[clamp(1.7rem,7.2vw,4.5rem)] font-black text-white tracking-tight leading-[1.02] overflow-visible py-2">
                            INITIATE <br />
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-neon-purple via-neon-blue to-neon-purple italic pr-2 sm:pr-3">COLLABORATION&nbsp;</span>
                        </h2>

                    </motion.div>
                </div>

                {/* ── Contact Form & Info ── */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-12 mt-4 sm:mt-8">

                    {/* ─── Left: Contact Info Cards ─── */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-2 space-y-4 min-w-0"
                    >
                        <h3 className="text-sm font-black text-white uppercase tracking-[0.3em] mb-6">Connect</h3>
                        {contactCards.map((card, i) => (
                            <InfoCard key={card.title} {...card} index={i} />
                        ))}

                        {/* Status */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ delay: 0.3 }}
                            className="pt-6 mt-6 border-t border-white/10"
                        >
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <div className="w-3 h-3 bg-neon-blue rounded-full" />
                                    <motion.div
                                        className="absolute inset-0 bg-neon-blue rounded-full"
                                        animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    />
                                </div>
                                <div>
                                    <p className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">Status</p>
                                    <p className="text-sm font-bold text-neon-blue">Available for projects</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* ─── Right: Contact Form ─── */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-3 min-w-0"
                    >
                        <div className="group relative p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-[2.5rem] border border-white/10 bg-[#080b14]/90 backdrop-blur-md shadow-2xl transition-all duration-500">
                            <motion.div 
                                className="pointer-events-none absolute -inset-px rounded-2xl sm:rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                style={{
                                    border: '2px solid transparent',
                                    backgroundImage: 'linear-gradient(to right, #3b82f6, #8b5cf6, #3b82f6)',
                                    backgroundSize: '200% 200%',
                                    animation: 'gradient-flow 4s ease infinite',
                                    mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                                    maskComposite: 'exclude',
                                    WebkitMaskComposite: 'xor'
                                }}
                            />
                            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <ModernInput
                                        id="contact-name"
                                        label="Full Name"
                                        placeholder="John Doe"
                                        value={formData.name}
                                        onChange={handleChange('name')}
                                        icon={User}
                                        required
                                    />
                                    <ModernInput
                                        id="contact-phone"
                                        label="Phone Number"
                                        type="tel"
                                        placeholder="+94 77 123 4567"
                                        value={formData.phone}
                                        onChange={handleChange('phone')}
                                        icon={Phone}
                                        required
                                    />
                                </div>

                                <ModernInput
                                    id="contact-email"
                                    label="Email Address (Optional)"
                                    type="email"
                                    placeholder="john@example.com"
                                    value={formData.email}
                                    onChange={handleChange('email')}
                                    icon={AtSign}
                                />

                                <ModernInput
                                    id="contact-message"
                                    label="Message"
                                    type="textarea"
                                    placeholder="Tell me about your project or idea..."
                                    value={formData.message}
                                    onChange={handleChange('message')}
                                    required
                                />

                                {/* Submit Button */}
                                <motion.button
                                    type="submit"
                                    disabled={status === 'sending' || status === 'sent'}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="group relative w-full py-5 rounded-xl overflow-hidden font-black text-sm uppercase tracking-[0.3em] transition-all duration-500 disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
                                >
                                    {/* Button background */}
                                    <div className={`absolute inset-0 transition-colors duration-300 ${status === 'error' ? 'bg-red-500' : 'bg-neon-blue'}`} />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />

                                    {/* Shimmer effect */}
                                    <div className="absolute inset-0 overflow-hidden">
                                        <div className="absolute top-0 left-0 w-1/2 h-full bg-white/10 -skew-x-20 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                                    </div>

                                    {/* Button content */}
                                    <AnimatePresence mode="wait">
                                        {status === 'idle' && (
                                            <motion.span
                                                key="idle"
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                className="relative z-10 flex items-center justify-center gap-2 text-black"
                                            >
                                                <FiSend size={16} />
                                                Send Message
                                            </motion.span>
                                        )}
                                        {status === 'sending' && (
                                            <motion.span
                                                key="sending"
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                className="relative z-10 flex items-center justify-center gap-2 text-black"
                                            >
                                                <motion.div
                                                    animate={{ rotate: 360 }}
                                                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                                >
                                                    <MessageCircle size={16} />
                                                </motion.div>
                                                Sending...
                                            </motion.span>
                                        )}
                                        {status === 'sent' && (
                                            <motion.span
                                                key="sent"
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.8 }}
                                                className="relative z-10 flex items-center justify-center gap-2 text-black"
                                            >
                                                <CheckCircle size={16} />
                                                Message Sent!
                                            </motion.span>
                                        )}
                                        {status === 'error' && (
                                            <motion.span
                                                key="error"
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.8 }}
                                                className="relative z-10 flex items-center justify-center gap-2 text-black"
                                            >
                                                <AlertTriangle size={16} />
                                                Send Failed!
                                            </motion.span>
                                        )}
                                    </AnimatePresence>
                                </motion.button>

                                <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                                    I'll respond within 24 hours. Let's create something incredible.
                                </p>

                                {status === 'sent' && (
                                    <p className="text-xs text-emerald-400 text-center font-semibold">
                                        Your message was sent directly to {PERSONAL_EMAIL}.
                                    </p>
                                )}

                                {status === 'error' && (
                                    <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-200 space-y-2 text-center">
                                        <p className="font-semibold">
                                            Email delivery error: {errorDetail}
                                        </p>
                                        <a
                                            href={mailtoFallbackHref}
                                            className="inline-flex items-center gap-1.5 text-neon-blue hover:underline font-bold"
                                        >
                                            <FiMail size={13} />
                                            <span>Send directly via your email app instead</span>
                                        </a>
                                    </div>
                                )}
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
