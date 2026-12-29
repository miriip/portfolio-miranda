import { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';

const Header = () => {
    const { t } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: t.nav.about, href: '#about' },
        { name: t.nav.experience, href: '#experience' },
        { name: t.nav.projects, href: '#projects' },
        { name: t.nav.certifications, href: '#certifications' },
        { name: t.nav.contact, href: '#contact' },
    ];

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled
                    ? 'bg-dark/80 backdrop-blur-md border-b border-primary/10 py-4 shadow-lg shadow-black/10'
                    : 'bg-transparent py-6'
                }`}
        >
            <div className="container mx-auto px-4 flex justify-between items-center">
                <a href="#" className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent hover:brightness-125 transition-all">
                    Portfolio
                </a>

                <div className="flex items-center gap-2.5 sm:gap-4">
                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-8">
                        <ul className="flex space-x-8 text-sm font-medium text-body">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <a href={link.href} className="nav-link relative hover:text-primary transition-colors inline-block">
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <div className="flex items-center gap-4 pl-8 border-l border-line">
                            <SocialLink href="https://github.com/miriip" label="GitHub" icon={<Github size={18} />} />
                            <SocialLink href="https://www.linkedin.com/in/miranda-guerra-893256375" label="LinkedIn" icon={<Linkedin size={18} />} />
                        </div>
                    </nav>

                    <ThemeToggle />
                    <LanguageSwitcher />

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden text-light hover:text-primary transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
                        aria-expanded={isOpen}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Barra de progreso de lectura */}
            <motion.div
                style={{ scaleX: progress }}
                className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-gradient-to-r from-primary to-secondary"
                aria-hidden="true"
            />

            {/* Mobile Nav */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-dark border-b border-primary/20 overflow-hidden"
                    >
                        <div className="container mx-auto px-4 py-8 flex flex-col gap-6">
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    className="text-lg font-medium text-light hover:text-primary transition-colors pl-4 border-l-2 border-transparent hover:border-primary"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </a>
                            ))}
                            <div className="flex gap-6 pt-6 border-t border-line justify-center">
                                <SocialLink href="https://github.com/miriip" label="GitHub" icon={<Github size={20} />} />
                                <SocialLink href="https://www.linkedin.com/in/miranda-guerra-893256375" label="LinkedIn" icon={<Linkedin size={20} />} />
                                <SocialLink href="mailto:guerra.mirandamg@gmail.com" label="Email" icon={<Mail size={20} />} />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

const SocialLink = ({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="text-muted hover:text-primary transition-colors hover:-translate-y-0.5 transform duration-300"
    >
        {icon}
    </a>
);

export default Header;