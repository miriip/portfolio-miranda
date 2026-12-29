import { useEffect, useState } from 'react';
import { LanguageContext } from './LanguageContext';
import { languages, translations, type Language } from './translations';

const STORAGE_KEY = 'language';

const findLanguage = (value: string | null | undefined): Language | undefined =>
    languages.find(({ code }) => code === value?.slice(0, 2).toLowerCase())?.code;

const readSaved = () => {
    try {
        return localStorage.getItem(STORAGE_KEY);
    } catch {
        return null; // El navegador puede bloquear el almacenamiento
    }
};

// Orden: link con ?lang=en, última elección guardada, idioma del navegador y, si no hay traducción, inglés
const getInitialLanguage = (): Language =>
    findLanguage(new URLSearchParams(window.location.search).get('lang'))
    ?? findLanguage(readSaved())
    ?? findLanguage(navigator.language)
    ?? 'en';

const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
    const [language, setLanguageState] = useState<Language>(getInitialLanguage);
    const t = translations[language];

    useEffect(() => {
        document.documentElement.lang = language === 'zh' ? 'zh-CN' : language;
        document.title = t.meta.title;
        document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
    }, [language, t]);

    const setLanguage = (next: Language) => {
        setLanguageState(next);
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch {
            // Sin almacenamiento, el idioma dura hasta recargar la página
        }
        // Deja el idioma en la dirección para poder compartir el link
        const url = new URL(window.location.href);
        url.searchParams.set('lang', next);
        window.history.replaceState(null, '', url);
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export default LanguageProvider;
