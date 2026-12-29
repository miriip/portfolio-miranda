import { motion } from 'framer-motion';
import { BarChart3, Code2, Database, Server, Terminal } from 'lucide-react';

const About = () => {
    const skillGroups = [
        {
            title: "Desarrollo",
            icon: <Code2 size={18} />,
            skills: ["C#", ".NET", "Python", "JavaScript", "TypeScript", "React", "React Native", "Node.js", "Kotlin", "HTML5", "CSS3"]
        },
        {
            title: "Datos & BI",
            icon: <BarChart3 size={18} />,
            skills: ["SQL", "Power BI", "Power Query", "Excel", "Estadística aplicada"]
        },
        {
            title: "Bases de datos",
            icon: <Database size={18} />,
            skills: ["SQL Server", "PostgreSQL", "MySQL"]
        },
        {
            title: "Arquitectura & herramientas",
            icon: <Server size={18} />,
            skills: ["Microservicios", "RabbitMQ", "Docker", "Google Cloud", "Git", "Postman", "BPMN", "IA generativa"]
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
                        Sobre <span className="text-primary">Mí</span>
                    </h2>

                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
                            <p>
                                Soy Analista Programadora y estudiante avanzada de Ingeniería en Informática (UNAJ). Tengo base en desarrollo de software y me estoy especializando en datos y Business Intelligence.
                            </p>

                            <p>
                                Participé en el desarrollo de aplicaciones full stack, trabajando en backend, frontend y diseño de bases de datos, casi siempre en equipo. Me interesa entender cómo se construye un sistema y también qué se puede aprender de los datos que genera.
                            </p>

                            <p>
                                Busco una pasantía o un puesto junior part-time en datos, BI o desarrollo, donde pueda aportar lo que sé y seguir aprendiendo.
                            </p>
                        </div>

                        {/* Caja de habilidades (Stack) */}
                        <div className="bg-white/5 p-8 rounded-2xl border border-white/10 shadow-xl backdrop-blur-sm">
                            <h3 className="text-2xl font-semibold mb-6 text-primary flex items-center gap-2">
                                <Terminal className="text-secondary" />
                                Mi Stack Técnico
                            </h3>
                            <div className="space-y-6">
                                {skillGroups.map((group) => (
                                    <div key={group.title}>
                                        <h4 className="flex items-center gap-2 text-sm font-medium text-gray-400 mb-3">
                                            <span className="text-secondary">{group.icon}</span>
                                            {group.title}
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {group.skills.map((skill, index) => (
                                                <motion.span
                                                    key={skill}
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