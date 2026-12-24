import React from 'react';

import ChooseUs from '../../../images/why-choose-us.webp';

import './WhyChooseUs.css';

const reasons = [
	{
		id: 'experienced',
		title: 'Experienced Team',
		text: 'We have an extensive team of qualified professionals with a proven track record of rendering quality work.',
	},
	{
		id: 'affordable',
		title: 'Affordable Service Prices',
		text: 'As we aim to ensure that the best quality services are available for everyone, all our works are priced at genuine, competitive rates.',
	},
	{
		id: 'maintenance',
		title: 'Maintenance Support',
		text: 'Through our 24 hours functionality and free helpline, we ensure our presence whenever our customers are in need.',
	},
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
	return (
		<section className="why-choose-us_container">
			<h2 className="why-choose-us_title lg-text reg-text">
				Why Choose Us
			</h2>
			<div className="why-choose-us_content">
				<div className="why-choose-us_left">
					{reasons.map((reason) => (
						<div className="why-choose-us_item" key={reason.id}>
							<CheckIcon />
							<div>
								<h3 className="md-text reg-text">
									{reason.title}
								</h3>
								<p className="sm-text light-text why-choose-us_text">
									{reason.text}
								</p>
							</div>
						</div>
					))}
				</div>
				<img
					className="chooseus-img"
					src={ChooseUs}
					alt="Comfy Air technician servicing a home system"
				/>
			</div>
		</section>
	);
};

export default WhyChooseUs;