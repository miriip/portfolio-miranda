import { motion } from 'framer-motion';
import { BarChart3, BrainCircuit, ExternalLink, LineChart, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const Certifications = () => {
    const { t } = useLanguage();
    const certifications = [
        {
            ...t.certifications.powerBi,
            issuer: "Santander Open Academy",
            date: t.certifications.december,
            icon: <BarChart3 size={24} />
        },
        {
            ...t.certifications.statistics,
            issuer: "Accenture",
            date: t.certifications.december,
            icon: <LineChart size={24} />
        },
        {
            ...t.certifications.gemini,
            issuer: "Santander Open Academy",
            date: t.certifications.december,
            icon: <BrainCircuit size={24} />
        },
        {
            ...t.certifications.responsibleAi,
            issuer: "Accenture",
            date: "",
            icon: <ShieldCheck size={24} />
        }
    ];

    return (
        <section id="certifications" className="py-24 relative">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-light">
                        {t.certifications.title[0]} <span className="text-primary">{t.certifications.title[1]}</span>
                    </h2>
                    <p className="text-muted max-w-2xl mx-auto text-lg">
                        {t.certifications.intro}
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group flex gap-5 bg-surface p-6 rounded-2xl border border-line hover:border-primary/50 transition-[translate,border-color] hover:-translate-y-1 duration-300"
                        >
                            <span className="shrink-0 w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300">
                                {cert.icon}
                            </span>
                            <div>
                                <h3 className="text-lg font-bold text-light">{cert.title}</h3>
                                <p className="text-primary font-medium text-sm mb-3">
                                    {cert.issuer}{cert.date && ` · ${cert.date}`}
                                </p>
                                <p className="text-muted text-sm leading-relaxed">{cert.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <a href="https://www.linkedin.com/in/miranda-guerra-893256375/details/certifications/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-1 group">
                        {t.certifications.more} <ExternalLink size={16} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Certifications;
