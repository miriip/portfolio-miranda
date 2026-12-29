import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const Experience = () => {
    const { t } = useLanguage();
    const items = [
        { ...t.experience.crisalis, icon: <Briefcase size={20} /> },
        { ...t.experience.scholarship, icon: <Sparkles size={20} /> },
        { ...t.experience.analyst, icon: <GraduationCap size={20} /> },
        { ...t.experience.engineering, icon: <GraduationCap size={20} /> },
    ];

    return (
        <section id="experience" className="py-24 relative">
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

                <ol className="max-w-3xl mx-auto relative border-l border-primary/20 space-y-10 ml-5 md:ml-auto">
                    {items.map((item, index) => (
                        <motion.li
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative pl-10"
                        >
                            <span className="absolute -left-5 top-6 w-10 h-10 rounded-full bg-dark border border-primary/40 text-primary flex items-center justify-center">
                                {item.icon}
                            </span>
                            <div className="bg-white/5 p-6 md:p-8 rounded-2xl border border-white/10 hover:border-primary/50 transition-colors duration-300">
                                <p className="text-sm text-gray-400 mb-2">{item.period}</p>
                                <h3 className="text-xl md:text-2xl font-bold text-light">{item.title}</h3>
                                <p className="text-primary/80 font-medium text-sm mb-4">{item.place}</p>
                                <p className="text-gray-400 leading-relaxed text-sm md:text-base">{item.description}</p>
                                {item.tags.length > 0 && (
                                    <div className="flex flex-wrap gap-2 mt-5">
                                        {item.tags.map((tag) => (
                                            <span key={tag} className="text-xs font-medium px-3 py-1 bg-black/40 text-gray-300 rounded-full border border-white/10">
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
