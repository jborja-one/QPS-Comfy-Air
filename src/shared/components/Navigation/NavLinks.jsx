import { NavLink } from 'react-router-dom';
import Button from '../FormElements/Button';
import { useLanguage } from '../../../i18n/LanguageContext';
import './NavLinks.css';

const NavLinks = () => {
	const { lang, setLang, t } = useLanguage();

	return (
		<ul className="nav-links__container">
			<li><NavLink className="nav-links" to="/">{t('nav.home')}</NavLink></li>
			<li><NavLink className="nav-links" to="/about">{t('nav.about')}</NavLink></li>
			<li><NavLink className="nav-links" to="/services-cooling">{t('nav.services')}</NavLink></li>
			<li><NavLink className="nav-links" to="/contact">{t('nav.contact')}</NavLink></li>
			<li>
				<button
					type="button"
					className="lang-toggle"
					onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
					aria-label={lang === 'en' ? 'Cambiar a español' : 'Switch to English'}>
					{lang === 'en' ? 'ES' : 'EN'}
				</button>
			</li>
			<li>
				<Button className="btn" inverse onClick={() => navigate('/contact')}>
					<p className="bold-text reg-text">{t('nav.bookNow')}</p>
				</Button>
			</li>
		</ul>
	);
};

export default NavLinks;