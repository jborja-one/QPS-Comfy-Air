import React from 'react';

import ChooseUs from '../../../images/why-choose-us.webp';
import { useLanguage } from '../../../i18n/LanguageContext';

import './WhyChooseUs.css';

const reasons = [
	{ id: 'experienced', titleKey: 'whyChooseUs.experiencedTitle', textKey: 'whyChooseUs.experiencedText' },
	{ id: 'affordable', titleKey: 'whyChooseUs.affordableTitle', textKey: 'whyChooseUs.affordableText' },
	{ id: 'maintenance', titleKey: 'whyChooseUs.maintenanceTitle', textKey: 'whyChooseUs.maintenanceText' },
];

const CheckIcon = () => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="28"
		height="28"
		fill="#09aeb8"
		className="why-choose-us_icon"
		viewBox="0 0 16 16"
		aria-hidden="true">
		<path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
	</svg>
);

const WhyChooseUs = () => {
	const { t } = useLanguage();
	return (
		<section className="why-choose-us_container">
			<h2 className="why-choose-us_title lg-text reg-text">
				{t('whyChooseUs.title')}
			</h2>
			<div className="why-choose-us_content">
				<div className="why-choose-us_left">
					{reasons.map((reason) => (
						<div className="why-choose-us_item" key={reason.id}>
							<CheckIcon />
							<div>
								<h3 className="md-text reg-text">{t(reason.titleKey)}</h3>
								<p className="sm-text light-text why-choose-us_text">
									{t(reason.textKey)}
								</p>
							</div>
						</div>
					))}
				</div>
				<img
					className="chooseus-img"
					src={ChooseUs}
					alt={t('whyChooseUs.imgAlt')}
				/>
			</div>
		</section>
	);
};

export default WhyChooseUs;