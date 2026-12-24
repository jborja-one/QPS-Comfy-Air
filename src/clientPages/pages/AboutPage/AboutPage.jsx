import React from 'react';

import WhyChooseUs from '../../components/WhyChooseUs/WhyChooseUs';
import Services from '../../components/ServiceCards/ServiceCards';
import MainNav from '../../../shared/components/Navigation/MainNav';

import RicharPhoto from '../../../images/richar-photo.webp';
import AboutUs from '../../../images/about-us-header.webp';

import './AboutPage.css';

const promises = [
	'Unmatched performance, satisfaction service guarantees',
	'Home protection through our shoe covers and mats',
	'Upfront, flat rate pricing — no overtime charges',
	'Fast response across Salt Lake County',
	'Fixed right promise — done right guaranteed',
	'Clear communication and updates on service arrival',
];

const CheckIcon = () => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="32"
		height="32"
		fill="#09aeb8"
		className="about-page_check"
		viewBox="0 0 16 16"
		aria-hidden="true">
		<path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
	</svg>
);

const AboutPage = () => {
	return (
		<>
			<header className="about-page-header" id="about-page-header">
				<img
					className="about-page-header__img"
					src={AboutUs}
					alt="Comfy Air heating and cooling service"
				/>
				<h1 className="about-us-header_title bold-text">
					A bit
					<br />
					About Us
				</h1>
				<div className="main-nav__container">
					<MainNav />
				</div>
			</header>

			<section className="about-page_container">
				<div className="about-page_photo-wrap">
					<img
						className="about-page_richar-photo"
						src={RicharPhoto}
						alt="Richar Borja, owner of Comfy Air"
					/>
					<div className="about-page_img_content">
						<p className="about-page_img-text reg-text md-text">
							<span className="about-page_img-years">20</span>
							<br />
							years
							<br />
							experience
						</p>
					</div>
				</div>

				<div className="about-page_content-right">
					<h2 className="lg-text bold-text">Welcome</h2>
					<p className="md-text reg-text about-page_intro">
						We are trusted source of ac and heating maintenance
						repairs company
					</p>
					<ul className="about-page_content-list">
						{promises.map((promise) => (
							<li
								className="about-page_content-list-item"
								key={promise}>
								<CheckIcon />
								<p className="reg-text md-text">{promise}</p>
							</li>
						))}
					</ul>
					<div className="about-page_content-discount">
						<h2 className="discount-title lg-text reg-text">
							10% off
						</h2>
						<p className="discount-text md-text light-text">
							on all of our services <br />
							when you contact us through our site
						</p>
					</div>
				</div>
			</section>

			<WhyChooseUs />
			<Services />
		</>
	);
};

export default AboutPage;