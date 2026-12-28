import { useEffect } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';

export function usePageTitle(titleKey) {
    const { t, lang } = useLanguage();
    useEffect(() => {
        document.title = t(titleKey) + ' | Comfy Air';
    }, [t, lang, titleKey]);
}
