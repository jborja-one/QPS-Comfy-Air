import React, { useState } from 'react';

import WhyChooseUs from '../../components/WhyChooseUs/WhyChooseUs';
import InfoCards from '../../components/InfoCards/InfoCards';
import Button from '../../../shared/components/FormElements/Button';
import { useLanguage } from '../../../i18n/LanguageContext';
import { usePageTitle } from '../../../shared/hooks/usePageTitle';

import ContactHeader from '../../../images/contact-header.webp';
import User from '../../../images/user.webp';
import './ContactPage.css';

// Richar's email for quote requests. The product quote-form embed
// replaces this whole submit handler later.
const BUSINESS_EMAIL = 'richarborja@gmail.com';

function ContactPage() {
	usePageTitle('titles.contact');
	const { t } = useLanguage();
	const [formMessage, setFormMessage] = useState({
		fullName: '',
		phoneNumber: '',
		email: '',
		service: '',
		message: '',
	});
	const [notice, setNotice] = useState('');

	const { fullName, phoneNumber, email, service, message } = formMessage;

	const handleChange = (e) => {
		setFormMessage((prev) => ({
			...prev,
			[e.target.name]: e.target.value,
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();

		const subject = encodeURIComponent(
			`Quote request: ${service} - ${fullName}`
		);
		const body = encodeURIComponent(
			`Name: ${fullName}\nPhone: ${phoneNumber}\nEmail: ${email}\nService: ${service}\n\n${message}`
		);
		window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
		setNotice(t('contact.notice'));
	};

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
					<form onSubmit={handleSubmit}>
						<div className="contact-form__row">
							<div className="form-floating">
								<input
									type="text"
									name="fullName"
									value={fullName}
									onChange={handleChange}
									className="form-control form-input"
									id="floatingInput"
									placeholder={t('contact.fullName')}
									required
								/>
								<label htmlFor="floatingInput">{t('contact.fullName')}</label>
							</div>
							<div className="form-floating">
								<input
									type="tel"
									name="phoneNumber"
									value={phoneNumber}
									onChange={handleChange}
									className="form-control form-input"
									id="floatingPhone"
									placeholder={t('contact.phonePlaceholder')}
									required
								/>
								<label htmlFor="floatingPhone">{t('contact.phone')}</label>
							</div>
						</div>
						<div className="contact-form__row">
							<div className="form-floating">
								<input
									type="email"
									name="email"
									value={email}
									onChange={handleChange}
									className="form-control form-input"
									id="floatingEmail"
									placeholder={t('contact.email')}
									required
								/>
								<label htmlFor="floatingEmail">{t('contact.email')}</label>
							</div>
							<div className="form-floating">
								<select
									name="service"
									value={service}
									onChange={handleChange}
									className="form-control form-input"
									id="floatingSelect"
									aria-label={t('contact.selectService')}
									required>
									<option value="">{t('contact.needHelp')}</option>
									<option value="cooling">{t('contact.cooling')}</option>
									<option value="heating">{t('contact.heating')}</option>
									<option value="maintenance">{t('contact.maintenance')}</option>
									<option value="diagnostic">{t('contact.diagnostics')}</option>
								</select>
								<label htmlFor="floatingSelect">
									{t('contact.selectService')}
								</label>
							</div>
						</div>
						<div className="form-floating">
							<textarea
								className="form-control form-input"
								name="message"
								value={message}
								onChange={handleChange}
								placeholder={t('contact.messagePlaceholder')}
								id="floatingTextarea"
								required></textarea>
							<label htmlFor="floatingTextarea">{t('contact.howHelp')}</label>
						</div>
						{notice && (
							<p className="contact-form__notice" role="status">
								{notice}
							</p>
						)}
						<div className="contact-form__submit">
							<Button className="md-btn" type="submit">
								{t('contact.submit')}
							</Button>
						</div>
					</form>
				</div>
			</section>

			<InfoCards />
			<WhyChooseUs />
		</>
	);
}

export default ContactPage;