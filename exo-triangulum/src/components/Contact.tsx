import { Mail, Linkedin, Github } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const Contact = () => {
    const { t } = useLanguage();
    return (
        <section id="contact" className="py-24 text-light relative">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-8"><span className="text-primary">{t.contact.title}</span></h2>

                <p className="mb-12 text-lg text-body max-w-2xl mx-auto">
                    {t.contact.text}
                </p>

                {/* Contenedor de los botones */}
                <div className="flex flex-col md:flex-row justify-center items-center gap-8">

                    {/* Botón de Email */}
                    <a
                        href="mailto:guerra.mirandamg@gmail.com"
                        className="flex items-center gap-3 px-6 py-4 bg-surface border border-line hover:bg-primary hover:text-dark transition-[translate,background-color,color] hover:-translate-y-1 duration-300 rounded-lg shadow-lg group"
                    >
                        <Mail className="w-6 h-6 text-primary group-hover:text-dark" />
                        <span className="font-medium">guerra.mirandamg@gmail.com</span>
                    </a>

                    {/* Botón de LinkedIn */}
                    <a
                        href="https://www.linkedin.com/in/miranda-guerra-893256375"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-6 py-4 bg-surface border border-line hover:bg-[#0077b5] hover:text-white transition-[translate,background-color,color] hover:-translate-y-1 duration-300 rounded-lg shadow-lg group"
                    >
                        <Linkedin className="w-6 h-6 text-primary group-hover:text-white" />
                        <span className="font-medium">LinkedIn</span>
                    </a>

                    {/* Botón de GitHub */}
                    <a
                        href="https://github.com/miriip"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-6 py-4 bg-surface border border-line hover:bg-black hover:text-white transition-[translate,background-color,color] hover:-translate-y-1 duration-300 rounded-lg shadow-lg group"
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