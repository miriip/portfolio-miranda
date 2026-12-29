import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, GraduationCap, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const Experience = () => {
    const { t } = useLanguage();
    const listRef = useRef<HTMLOListElement>(null);
    const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 0.7', 'end 0.6'] });
    const lineScale = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

    const items = [
        { ...t.experience.crisalis, icon: <Briefcase size={20} /> },
        { ...t.experience.scholarship, icon: <Sparkles size={20} /> },
        { ...t.experience.analyst, icon: <GraduationCap size={20} /> },
        { ...t.experience.engineering, icon: <GraduationCap size={20} /> },
    ];

    return (
        <section id="experience" className="py-24 relative overflow-x-clip">
            <div className="container mx-auto px-4">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-5xl font-bold mb-16 text-center text-light"
                >
                    {t.experience.title[0]} <span className="text-primary">{t.experience.title[1]}</span>
                </motion.h2>

                <ol ref={listRef} className="max-w-3xl mx-auto relative border-l border-primary/20 space-y-10 ml-5 md:ml-auto">
                    {/* Línea que se completa al bajar */}
                    <motion.span
                        style={{ scaleY: lineScale }}
                        className="absolute top-0 -left-px w-0.5 h-full origin-top bg-gradient-to-b from-primary to-secondary"
                        aria-hidden="true"
                    />
                    {items.map((item, index) => (
                        <motion.li
                            key={index}
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative pl-10"
                        >
                            <span className="absolute -left-5 top-6 w-10 h-10 rounded-full bg-dark border border-primary/40 text-primary flex items-center justify-center">
                                {item.icon}
                            </span>
                            <div className="bg-surface p-6 md:p-8 rounded-2xl border border-line hover:border-primary/50 transition-colors duration-300">
                                <p className="text-sm text-muted mb-2">{item.period}</p>
                                <h3 className="text-xl md:text-2xl font-bold text-light">{item.title}</h3>
                                <p className="text-primary font-medium text-sm mb-4">{item.place}</p>
                                <p className="text-muted leading-relaxed text-sm md:text-base">{item.description}</p>
                                {item.tags.length > 0 && (
                                    <div className="flex flex-wrap gap-2 mt-5">
                                        {item.tags.map((tag) => (
                                            <span key={tag} className="text-xs font-medium px-3 py-1 bg-chip text-body rounded-full border border-line">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </motion.li>
                    ))}
                </ol>
            </div>
        </section>
    );
};

export default Experience;
