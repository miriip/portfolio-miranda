import { useState } from 'react';
import { flushSync } from 'react-dom';
import { Moon, Sun } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

type Theme = 'dark' | 'light';

// El tema guardado se aplica en index.html, antes de que cargue la página
const getTheme = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

const ThemeToggle = () => {
    const { t } = useLanguage();
    const [theme, setTheme] = useState<Theme>(getTheme);
    const label = theme === 'dark' ? t.nav.lightMode : t.nav.darkMode;

    const applyTheme = (next: Theme) => {
        document.documentElement.dataset.theme = next;
        setTheme(next);
        try {
            localStorage.setItem('theme', next);
        } catch {
            // Sin almacenamiento, el tema dura hasta recargar la página
        }
    };

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        const next = theme === 'dark' ? 'light' : 'dark';
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (!document.startViewTransition || reducedMotion) {
            applyTheme(next);
            return;
        }

        const box = event.currentTarget.getBoundingClientRect();
        const x = box.left + box.width / 2;
        const y = box.top + box.height / 2;
        const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

        const transition = document.startViewTransition(() => flushSync(() => applyTheme(next)));
        transition.ready
            .then(() => {
                document.documentElement.animate(
                    { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
                    { duration: 600, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' },
                );
            })
            .catch(() => {
                // Si el navegador saltea la transición, el tema ya quedó aplicado
            });
    };

    return (
        <button
            type="button"
            onClick={handleClick}
            aria-label={label}
            title={label}
            className="shrink-0 p-2 rounded-full bg-surface border border-line text-body hover:text-primary hover:border-primary/50 hover:rotate-45 transition-[rotate,color,border-color] duration-300 cursor-pointer"
        >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
    );
};

export default ThemeToggle;
