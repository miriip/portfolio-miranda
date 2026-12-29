import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Sparkles } from 'lucide-react';

const Experience = () => {
    const items = [
        {
            title: "Bootcamp Crisalis, 9.ª edición",
            place: "Finnegans",
            period: "Nov. 2026 - Actualidad",
            description: "Programa intensivo de desarrollo de software empresarial. Trabajo con Python, SQL y CSS, modelado de procesos de negocio con BPMN, integración de herramientas de inteligencia artificial y resolución de desafíos en equipo con Design Thinking.",
            tags: ["Python", "SQL", "BPMN", "IA", "Design Thinking"],
            icon: <Briefcase size={20} />
        },
        {
            title: "Programa de Becas Universitarias",
            place: "Fundación Pampa Energía y Fundación Pescar",
            period: "2026",
            description: "Becaria seleccionada. Formación en comunicación efectiva, trabajo en equipo, liderazgo, organización y preparación para el ámbito profesional.",
            tags: ["Comunicación", "Trabajo en equipo", "Liderazgo"],
            icon: <Sparkles size={20} />
        },
        {
            title: "Analista Programadora",
            place: "Universidad Nacional Arturo Jauretche (UNAJ)",
            period: "2023 - 2026",
            description: "Título intermedio de Ingeniería en Informática. Programación, algoritmos y estructuras de datos, bases de datos, ingeniería de software, sistemas operativos y redes.",
            tags: [],
            icon: <GraduationCap size={20} />
        },
        {
            title: "Ingeniería en Informática",
            place: "Universidad Nacional Arturo Jauretche (UNAJ)",
            period: "2023 - Actualidad",
            description: "Carrera en curso, etapa avanzada, con orientación hacia Data Analytics, Business Intelligence y Product Analytics.",
            tags: [],
            icon: <GraduationCap size={20} />
        }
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
                    Experiencia y <span className="text-primary">Formación</span>
                </motion.h2>

                <ol className="max-w-3xl mx-auto relative border-l border-primary/20 space-y-10 ml-5 md:ml-auto">
                    {items.map((item) => (
                        <motion.li
                            key={item.title}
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
