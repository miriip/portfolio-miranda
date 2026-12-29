import { createContext, useContext } from 'react';
import { translations, type Language, type Translation } from './translations';

interface LanguageContextValue {
    language: Language;
    setLanguage: (language: Language) => void;
    t: Translation;
}

export const LanguageContext = createContext<LanguageContextValue>({
    language: 'es',
    setLanguage: () => {},
    t: translations.es,
});

export const useLanguage = () => useContext(LanguageContext);
