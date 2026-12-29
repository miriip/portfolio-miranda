import { motion } from 'framer-motion';
import { BarChart3, Code2, Database, Server, Terminal } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const About = () => {
    const { t } = useLanguage();
    const skillGroups = [
        {
            title: t.about.groups.development,
            icon: <Code2 size={18} />,
            skills: ["C#", ".NET", "Python", "JavaScript", "TypeScript", "React", "React Native", "Node.js", "Kotlin", "HTML5", "CSS3"]
        },
        {
            title: t.about.groups.data,
            icon: <BarChart3 size={18} />,
            skills: ["SQL", "Power BI", "Power Query", "Excel", t.about.skills.statistics]
        },
        {
            title: t.about.groups.databases,
            icon: <Database size={18} />,
            skills: ["SQL Server", "PostgreSQL", "MySQL"]
        },
        {
            title: t.about.groups.tools,
            icon: <Server size={18} />,
            skills: [t.about.skills.microservices, "RabbitMQ", "Docker", "Google Cloud", "Git", "Postman", "BPMN", t.about.skills.generativeAi]
        },
    ];

    return (
        <section id="about" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-6xl mx-auto"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-light">
                        {t.about.title[0]} <span className="text-primary">{t.about.title[1]}</span>
                    </h2>

                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
                            {t.about.paragraphs.map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>

                        {/* Caja de habilidades (Stack) */}
                        <div className="bg-white/5 p-8 rounded-2xl border border-white/10 shadow-xl backdrop-blur-sm">
                            <h3 className="text-2xl font-semibold mb-6 text-primary flex items-center gap-2">
                                <Terminal className="text-secondary" />
                                {t.about.stackTitle}
                            </h3>
                            <div className="space-y-6">
                                {skillGroups.map((group, groupIndex) => (
                                    <div key={groupIndex}>
                                        <h4 className="flex items-center gap-2 text-sm font-medium text-gray-400 mb-3">
                                            <span className="text-secondary">{group.icon}</span>
                                            {group.title}
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {group.skills.map((skill, index) => (
                                                <motion.span
                                                    key={index}
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    whileInView={{ opacity: 1, scale: 1 }}
                                                    viewport={{ once: true }}
                                                    transition={{ delay: index * 0.05 }}
                                                    className="bg-black/40 hover:bg-primary/20 border border-white/10 hover:border-primary/50 px-3 py-1.5 rounded-lg transition-colors cursor-default font-medium text-gray-200 text-sm"
                                                >
                                                    {skill}
                                                </motion.span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;