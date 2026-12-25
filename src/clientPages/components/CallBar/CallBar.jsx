import { Link } from 'react-router-dom';
import { useLanguage } from '../../../i18n/LanguageContext';
import './CallBar.css';

const CallBar = () => {
    const { t } = useLanguage();
    return (
        <div className="call-bar">
            <a className="call-bar__call" href="tel:+18016886619">
                {t('callBar.call')}
            </a>
            <Link className="call-bar__quote" to="/contact#quote">
                {t('callBar.quote')}
            </Link>
        </div>
    );
};

export default CallBar;

