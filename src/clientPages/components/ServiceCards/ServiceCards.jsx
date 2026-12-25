import React from 'react';
import { Link } from 'react-router-dom';

import AirConditioningPhoto from '../../../images/service-card-air-conditioning.webp';
import HeatingPhoto from '../../../images/service-card-heating.webp';
import RepairPhoto from '../../../images/repair-photo.webp';
import { useLanguage } from '../../../i18n/LanguageContext';
import './ServiceCards.css';

const services = [
	{
		id: 'cooling',
		titleKey: 'serviceCards.coolingTitle',
		image: AirConditioningPhoto,
		altKey: 'serviceCards.coolingAlt',
		textKey: 'serviceCards.diagnosticText',
		to: '/services-cooling',
	},
	{
		id: 'heating',
		titleKey: 'serviceCards.heatingTitle',
		image: HeatingPhoto,
		altKey: 'serviceCards.heatingAlt',
		textKey: 'serviceCards.diagnosticText',
		to: '/services-heating',
	},
	{
		id: 'repairs',
		titleKey: 'serviceCards.repairsTitle',
		image: RepairPhoto,
		altKey: 'serviceCards.repairsAlt',
		textKey: 'serviceCards.repairText',
		to: '/services-maintenance',
	},
];

function ServiceCards() {
	const { t } = useLanguage();
	return (
		<section className="service-cards_container">
			<h2 className="lg-text reg-text text-center service-cards_title">
				{t('serviceCards.title')}
			</h2>
			<div className="service-card_box">
				{services.map((service) => (
					<article className="service-card" key={service.id}>
						<img
							className="service-card_img"
							src={service.image}
							alt={t(service.altKey)}
						/>
						<div className="service-card_content">
							<h3 className="lg-text reg-text service-card_title">
								{t(service.titleKey)}
							</h3>
							<p className="sm-text light-text service-card_text">
								{t(service.textKey)}
							</p>
							<Link className="service-card_btn bold-text" to={service.to}>
								{t('aboutSection.learnMore')}
							</Link>
						</div>
					</article>
				))}
			</div>
			<div className="mid-banner">
				<h2 className="lg-text reg-text text-center">
					{t('serviceCards.banner')}
				</h2>
				<Link className="banner-btn bold-text" to="/contact#quote">
					{t('nav.freeQuote')}
				</Link>
			</div>
		</section>
	);
}

export default ServiceCards;

