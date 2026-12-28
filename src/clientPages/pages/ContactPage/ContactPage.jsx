import React, { useEffect } from 'react';

import WhyChooseUs from '../../components/WhyChooseUs/WhyChooseUs';
import InfoCards from '../../components/InfoCards/InfoCards';
import { useLanguage } from '../../../i18n/LanguageContext';
import { usePageTitle } from '../../../shared/hooks/usePageTitle';

import ContactHeader from '../../../images/contact-header.webp';
import User from '../../../images/user.webp';
import './ContactPage.css';

const CREW_API_URL = import.meta.env.VITE_CREW_API_URL || 'http://localhost:4000';

function ContactPage() {
	usePageTitle('titles.contact');
	const { lang, t } = useLanguage();

	useEffect(() => {
		const target = document.getElementById('crew-quote-form');
		if (!target) return undefined;
		target.innerHTML = '';

		const script = document.createElement('script');
		script.src = `${CREW_API_URL}/embed/crew-quote.js`;
		script.dataset.business = 'comfy-air';
		script.dataset.api = CREW_API_URL;
		script.dataset.lang = lang;
		script.async = true;
		document.body.appendChild(script);

		return () => {
			script.remove();
			target.innerHTML = '';
		};
	}, [lang]);

	return (
		<>
			<header className="contact-header">
				<img
					className="contact-header__img"
					src={ContactHeader}
					alt={t('contact.headerAlt')}
				/>
				<h1 className="contact-header_title bold-text">{t('contact.title')}</h1>
			</header>

			<section className="contact-layout">
				<div className="contact-intro">
					<h2 className="lg-text reg-text">{t('contact.introTitle')}</h2>
					<p className="md-text light-text contact-intro__text">
						{t('contact.introText')}
					</p>
					<div className="contact-user">
						<img
							className="contact-user__img"
							src={User}
							alt={t('aboutPage.photoAlt')}
						/>
						<h3 className="md-text reg-text">Richar Borja</h3>
						<p className="sm-text reg-text">{t('contact.owner')}</p>
					</div>
				</div>

				<div className="contact-form-wrap" id="quote">
					<h2 className="lg-text reg-text text-center">
						{t('nav.freeQuote')}
					</h2>
					<p className="md-text light-text text-center contact-form__subtitle">
						{t('contact.formSubtitle')}
					</p>
					<div id="crew-quote-form" />
				</div>
			</section>

			<InfoCards />
			<WhyChooseUs />
		</>
	);
}

export default ContactPage;