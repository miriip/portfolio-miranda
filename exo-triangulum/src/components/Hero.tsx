import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const Hero = () => {
    const { t } = useLanguage();
    return (
        <section id="hero" className="min-h-screen pt-24 pb-16 md:py-0 flex items-center justify-center relative overflow-hidden text-light">
            <div className="container mx-auto px-4 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-xl md:text-2xl font-medium text-primary mb-4 tracking-wide uppercase">
                        {t.hero.greeting}
                    </h2>

                    <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                        <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                            Miranda Julieta Guerra
                        </span>
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
                        <span className="text-white font-semibold">{t.hero.role}</span>
                        <br />
                        {t.hero.focus[0]} <span className="text-primary">&</span> {t.hero.focus[1]}
                        <br />
                        {t.hero.studies}
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                        <a
                            href="#projects"
                            className="bg-primary hover:brightness-110 text-dark px-8 py-3 rounded-full font-semibold transition-all shadow-lg shadow-primary/25 transform hover:scale-105"
                        >
                            {t.hero.projectsButton}
                        </a>
                        <a
                            href="#contact"
                            className="border border-gray-600 hover:border-light text-gray-300 hover:text-white px-8 py-3 rounded-full font-semibold transition-all hover:bg-white/5"
                        >
                            {t.hero.contactButton}
                        </a>
                    </div>

                    <div className="mt-12 flex items-center justify-center gap-6">
                        <SocialLink href="https://github.com/miriip" label="GitHub" icon={<Github size={24} />} />
                        <SocialLink href="https://www.linkedin.com/in/miranda-guerra-893256375" label="LinkedIn" icon={<Linkedin size={24} />} />
                        <SocialLink href="mailto:guerra.mirandamg@gmail.com" label="Email" icon={<Mail size={24} />} />
                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="hidden md:block absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer"
            >
                <a href="#about" aria-label={t.hero.scrollDown} className="text-gray-500 hover:text-white transition-colors">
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
        className="text-gray-400 hover:text-white hover:scale-110 transition-all duration-300 bg-white/5 p-3 rounded-full hover:bg-white/10 border border-white/5 hover:border-white/20"
    >
        {icon}
    </a>
);

export default Hero;