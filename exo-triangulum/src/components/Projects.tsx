import { motion } from 'framer-motion';
import { ExternalLink, Github, Music, Coffee, Utensils, Globe, Palette, PawPrint } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface Project {
    title: string;
    subtitle: string;
    description: string;
    tags: string[];
    links: { code?: string; demo?: string };
    icon: React.ReactNode;
    gradient: string;
    status?: string;
}

const Projects = () => {
    const { t } = useLanguage();
    const projects: Project[] = [
        {
            ...t.projects.petbridge,
            tags: ["React Native", "Expo", "TypeScript", "Kotlin", "Jetpack Compose"],
            links: {
                demo: "https://petbridge-hibirido.vercel.app"
            },
            icon: <PawPrint size={48} />,
            gradient: "from-rose-400/90 to-rose-900/90",
            status: t.projects.inProgress
        },
        {
            ...t.projects.soundlist,
            tags: [".NET 8", t.about.skills.microservices, "RabbitMQ", "PostgreSQL", "Entity Framework", "Google Cloud", t.projects.aiTag],
            links: {
                code: "https://github.com/SoundList"
            },
            icon: <Music size={48} />,
            gradient: "from-violet-500/90 to-violet-900/90"
        },
        {
            ...t.projects.cafe,
            tags: [".NET", "MySQL", "JavaScript", "HTML5", "CSS3"],
            links: {
                code: "https://github.com/miriip/Proyecto_Cafe_el_Mejor"
            },
            icon: <Coffee size={48} />,
            gradient: "from-amber-800/90 to-amber-950/90"
        },
        {
            ...t.projects.restaurant,
            tags: [".NET", "C#", "SQL Server", "Entity Framework", "JavaScript", "HTML5", "CSS3"],
            links: {
                code: "https://github.com/miriip/TP_Restaurante"
            },
            icon: <Utensils size={48} />,
            gradient: "from-[#ffc0cb]/90 to-[#ffb6c1]/90"
        },
        {
            ...t.projects.nimbus,
            tags: ["TypeScript", "React", "CSS3", "Vercel"],
            links: {
                code: "https://github.com/miriip/Nimbus_Art-",
                demo: "https://nimbus-art-two.vercel.app"
            },
            icon: <Palette size={48} />,
            gradient: "from-purple-600/90 to-pink-600/90"
        }
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <section id="projects" className="py-24 relative">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-light">
                        {t.projects.title[0]} <span className="text-primary">{t.projects.title[1]}</span>
                    </h2>
                    <p className="text-muted max-w-2xl mx-auto text-lg">
                        {t.projects.intro}
                    </p>
                </motion.div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto"
                >
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            variants={item}
                            className="group first:md:col-span-2 bg-surface rounded-2xl overflow-hidden border border-line hover:border-primary/50 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 flex flex-col"
                        >
                            {/* Cabecera con Gradiente */}
                            <div className={`project-cover h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
                                {project.status && (
                                    <span className="absolute top-4 right-4 z-10 text-xs font-medium px-3 py-1 rounded-full bg-black/50 text-white border border-white/20">
                                        {project.status}
                                    </span>
                                )}
                                <div className="text-white/30 group-hover:text-white/90 group-hover:scale-125 group-hover:-rotate-6 transition-all duration-500">
                                    {project.icon}
                                </div>
                            </div>

                            <div className="p-8 flex-1 flex flex-col">
                                <div>
                                    <h3 className="text-2xl font-bold text-light group-hover:text-primary transition-colors">
                                        {project.title}
                                    </h3>
                                    {/* Subtítulo técnico */}
                                    <p className="text-primary font-medium text-sm mb-3 uppercase tracking-wider">
                                        {project.subtitle}
                                    </p>
                                </div>

                                <p className="text-muted mb-6 leading-relaxed flex-1 text-sm md:text-base">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-8">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="text-xs font-medium px-3 py-1 bg-chip text-body rounded-full border border-line hover:border-primary/30 transition-colors">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center gap-4 mt-auto pt-6 border-t border-line">
                                    {project.links.demo && (
                                        <a
                                            href={project.links.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 text-light hover:text-primary font-medium transition-colors text-sm bg-surface px-4 py-2 rounded-lg hover:bg-surface-hover"
                                        >
                                            <Globe size={16} /> {t.projects.live}
                                        </a>
                                    )}
                                    {project.links.code && (
                                        <a
                                            href={project.links.code}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 text-light hover:text-primary font-medium transition-colors text-sm bg-surface px-4 py-2 rounded-lg hover:bg-surface-hover"
                                        >
                                            <Github size={16} /> {t.projects.code}
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                <div className="text-center mt-16">
                    <a href="https://github.com/miriip" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-1 group">
                        {t.projects.more} <ExternalLink size={16} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Projects;