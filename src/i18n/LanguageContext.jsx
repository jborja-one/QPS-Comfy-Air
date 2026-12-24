import { createContext, useContext, useEffect, useState } from 'react';
import { translations } from './translations';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
    const [lang, setLang] = useState(() => {
        const saved = localStorage.getItem('comfy-lang');
        if (saved) return saved;
        return navigator.language.startsWith('es') ? 'es' : 'en';
    });

    useEffect(() => {
        localStorage.setItem('comfy-lang', lang);
        document.documentElement.lang = lang;
    }, [lang]);

    const t = (key) => {
        const value = key
            .split('.')
            .reduce((obj, part) => obj?.[part], translations[lang]);
        return value ?? key;
    };

    return (
        <LanguageContext.Provider value={{ lang, setLang, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const ctx = useContext(LanguageContext);
    if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
    return ctx;
}