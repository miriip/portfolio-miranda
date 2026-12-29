import { motion } from 'framer-motion';
import { BarChart3, BrainCircuit, ExternalLink, LineChart, ShieldCheck } from 'lucide-react';

const Certifications = () => {
    const certifications = [
        {
            title: "Power BI",
            issuer: "Santander Open Academy",
            date: "Dic. 2026",
            description: "Conexión de orígenes de datos, limpieza y transformación con Power Query, modelado y creación de informes y paneles interactivos.",
            icon: <BarChart3 size={24} />
        },
        {
            title: "Métodos estadísticos en data analytics",
            issuer: "Accenture",
            date: "Dic. 2026",
            description: "Estadística descriptiva, distribuciones de probabilidad, intervalos de confianza, contraste de hipótesis, correlación y regresión.",
            icon: <LineChart size={24} />
        },
        {
            title: "Domina la IA con Gemini",
            issuer: "Santander Open Academy",
            date: "Dic. 2026",
            description: "Ingeniería de prompts, síntesis de información y herramientas de Google Gemini como Deep Research, Canvas y NotebookLM.",
            icon: <BrainCircuit size={24} />
        },
        {
            title: "Uso responsable de la IA generativa",
            issuer: "Accenture",
            date: "",
            description: "Aplicación ética y segura de la IA generativa, evaluación crítica de resultados y mitigación de riesgos.",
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
                        Mis <span className="text-primary">Certificaciones</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Formación complementaria en datos, Business Intelligence e inteligencia artificial.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={cert.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="flex gap-5 bg-white/5 p-6 rounded-2xl border border-white/10 hover:border-primary/50 transition-colors duration-300"
                        >
                            <span className="shrink-0 w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                                {cert.icon}
                            </span>
                            <div>
                                <h3 className="text-lg font-bold text-light">{cert.title}</h3>
                                <p className="text-primary/80 font-medium text-sm mb-3">
                                    {cert.issuer}{cert.date && ` · ${cert.date}`}
                                </p>
                                <p className="text-gray-400 text-sm leading-relaxed">{cert.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <a href="https://www.linkedin.com/in/miranda-guerra-893256375/details/certifications/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-gray-400 hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-1 group">
                        Ver certificados en LinkedIn <ExternalLink size={16} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Certifications;
