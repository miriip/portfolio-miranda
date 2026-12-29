import { ChevronDown, Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { languages, type Language } from '../i18n/translations';

const LanguageSwitcher = () => {
    const { language, setLanguage, t } = useLanguage();

    return (
        <div className="relative flex items-center text-body hover:text-primary transition-colors">
            <Globe size={16} className="hidden sm:block absolute left-3 pointer-events-none" />
            <select
                value={language}
                onChange={(event) => setLanguage(event.target.value as Language)}
                aria-label={t.nav.language}
                className="appearance-none cursor-pointer bg-surface border border-line hover:border-primary/50 rounded-full pl-3 sm:pl-9 pr-8 py-1.5 text-sm font-medium transition-colors"
            >
                {languages.map(({ code, name }) => (
                    <option key={code} value={code} lang={code} className="bg-dark text-light">
                        {name}
                    </option>
                ))}
            </select>
            <ChevronDown size={14} className="absolute right-3 pointer-events-none" />
        </div>
    );
};

export default LanguageSwitcher;
