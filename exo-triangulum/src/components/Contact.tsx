import { Mail, Linkedin, Github } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-24 text-light relative">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-8"><span className="text-primary">Contáctame</span></h2>

                <p className="mb-12 text-lg text-gray-300 max-w-2xl mx-auto">
                    ¿Buscas a alguien para tu equipo de datos, BI o desarrollo, o quieres colaborar en un proyecto?
                    ¡Envíame un mensaje directo o contáctame por redes!
                </p>

                {/* Contenedor de los botones */}
                <div className="flex flex-col md:flex-row justify-center items-center gap-8">

                    {/* Botón de Email */}
                    <a
                        href="mailto:guerra.mirandamg@gmail.com"
                        className="flex items-center gap-3 px-6 py-4 bg-white/5 border border-white/10 hover:bg-primary hover:text-dark transition-colors duration-300 rounded-lg shadow-lg group"
                    >
                        <Mail className="w-6 h-6 text-primary group-hover:text-dark" />
                        <span className="font-medium">guerra.mirandamg@gmail.com</span>
                    </a>

                    {/* Botón de LinkedIn */}
                    <a
                        href="https://www.linkedin.com/in/miranda-guerra-893256375"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-6 py-4 bg-white/5 border border-white/10 hover:bg-[#0077b5] transition-colors duration-300 rounded-lg shadow-lg group"
                    >
                        <Linkedin className="w-6 h-6 text-primary group-hover:text-white" />
                        <span className="font-medium">LinkedIn</span>
                    </a>

                    {/* Botón de GitHub */}
                    <a
                        href="https://github.com/miriip"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-6 py-4 bg-white/5 border border-white/10 hover:bg-black transition-colors duration-300 rounded-lg shadow-lg group"
                    >
                        <Github className="w-6 h-6 text-primary group-hover:text-white" />
                        <span className="font-medium">GitHub</span>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Contact;