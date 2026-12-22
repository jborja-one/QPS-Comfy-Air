import React from 'react';
import { Link } from 'react-router-dom';

import AirConditioningPhoto from '../../../images/service-card-air-conditioning.jpeg';
import HeatingPhoto from '../../../images/service-card-heating.jpeg';
import RepairPhoto from '../../../images/repair-photo.jpeg';
import './ServiceCards.css';

const services = [
	{
		id: 'cooling',
		title: 'Air Conditioning',
		image: AirConditioningPhoto,
		alt: 'Air conditioning service',
		text: 'Full diagnostic and planning for the best service and equipment available for your home or business.',
		to: '/services-cooling',
	},
	{
		id: 'heating',
		title: 'Heating',
		image: HeatingPhoto,
		alt: 'Heating service',
		text: 'Full diagnostic and planning for the best service and equipment available for your home or business.',
		to: '/services-heating',
	},
	{
		id: 'repairs',
		title: 'Repairs',
		image: RepairPhoto,
		alt: 'HVAC repair service',
		text: 'A proper diagnostic is key for a professional repair. Misdiagnosis are often the cause for equipment failures.',
		to: '/services-maintenance',
	},
];

function ServiceCards() {
	return (
		<section className="service-cards_container">
			<h2 className="lg-text reg-text text-center service-cards_title">
				Our Services
			</h2>
			<div className="service-card_box">
				{services.map((service) => (
					<article className="service-card" key={service.id}>
						<img
							className="service-card_img"
							src={service.image}
							alt={service.alt}
						/>
						<div className="service-card_content">
							<h3 className="lg-text reg-text service-card_title">
								{service.title}
							</h3>
							<p className="sm-text light-text service-card_text">
								{service.text}
							</p>
							<Link className="service-card_btn bold-text" to={service.to}>
								Learn More
							</Link>
						</div>
					</article>
				))}
			</div>
			<div className="mid-banner">
				<h2 className="lg-text reg-text text-center">
					No Overtime Charges, 7 Days a Week
				</h2>
				<Link className="banner-btn bold-text" to="/contact">
					Get a Free Quote
				</Link>
			</div>
		</section>
	);
}

export default ServiceCards;