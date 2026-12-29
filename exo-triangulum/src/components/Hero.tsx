import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

// Los elementos de la portada entran uno detrás del otro
const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } }
};

const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const Hero = () => {
    const { t } = useLanguage();
    return (
        <section id="hero" className="min-h-screen pt-24 pb-16 md:py-0 flex items-center justify-center relative overflow-hidden text-light">
            <div className="container mx-auto px-4 relative z-10 text-center">
                <motion.div variants={container} initial="hidden" animate="show">
                    <motion.h2 variants={item} className="text-xl md:text-2xl font-medium text-primary mb-4 tracking-wide uppercase">
                        {t.hero.greeting}
                    </motion.h2>

                    <motion.h1 variants={item} className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                        <span className="name-shimmer">
                            Miranda Julieta Guerra
                        </span>
                    </motion.h1>

                    <motion.p variants={item} className="text-xl md:text-2xl text-body mb-10 max-w-2xl mx-auto leading-relaxed">
                        <span className="text-light font-semibold">{t.hero.role}</span>
                        <br />
                        {t.hero.focus[0]} <span className="text-primary">&</span> {t.hero.focus[1]}
                        <br />
                        {t.hero.studies}
                    </motion.p>

                    <motion.div variants={item} className="flex flex-col md:flex-row items-center justify-center gap-6">
                        <a
                            href="#projects"
                            className="bg-primary hover:brightness-110 text-dark px-8 py-3 rounded-full font-semibold transition-all shadow-lg shadow-primary/25 transform hover:scale-105"
                        >
                            {t.hero.projectsButton}
                        </a>
                        <a
                            href="#contact"
                            className="border border-muted/50 hover:border-light text-body hover:text-light px-8 py-3 rounded-full font-semibold transition-all hover:bg-surface"
                        >
                            {t.hero.contactButton}
                        </a>
                    </motion.div>

                    <motion.div variants={item} className="mt-12 flex items-center justify-center gap-6">
                        <SocialLink href="https://github.com/miriip" label="GitHub" icon={<Github size={24} />} />
                        <SocialLink href="https://www.linkedin.com/in/miranda-guerra-893256375" label="LinkedIn" icon={<Linkedin size={24} />} />
                        <SocialLink href="mailto:guerra.mirandamg@gmail.com" label="Email" icon={<Mail size={24} />} />
                    </motion.div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="hidden md:block absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer"
            >
                <a href="#about" aria-label={t.hero.scrollDown} className="text-muted hover:text-light transition-colors">
                    <ArrowDown size={32} />
                </a>
            </motion.div>
        </section>
    );
};

const SocialLink = ({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="text-muted hover:text-light hover:scale-110 transition-all duration-300 bg-surface p-3 rounded-full hover:bg-surface-hover border border-line hover:border-primary/50"
    >
        {icon}
    </a>
);

export default Hero;