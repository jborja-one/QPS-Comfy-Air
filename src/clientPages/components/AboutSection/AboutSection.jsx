import { useLanguage } from '../../../i18n/LanguageContext';

import Button from '../../../shared/components/FormElements/Button';
import Home_about from '../../../images/home-page-about.webp';

import './AboutSection.css';

const AboutSection = () => {
	const { t } = useLanguage();
	return (
		<section className="about-section">
			<img
				className="about-section__img"
				src={Home_about}
				alt={t('aboutSection.imgAlt')}
			/>
			<div className="home-about_content">
				<h2 className="reg-text lg-text">{t('aboutSection.title')}</h2>
				<p className="md-text light-text my-4">{t('aboutSection.subtitle')}</p>
				<p className="sm-text light-text my-4">
					{t('aboutSection.body')}
				</p>
				<Button className="md-btn bold-text" to="/about">
					{t('aboutSection.learnMore')}
				</Button>
			</div>
		</section>
	);
};

export default AboutSection;