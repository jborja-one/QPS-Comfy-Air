import React from 'react';

import Button from '../../../shared/components/FormElements/Button';
import Home_about from '../../../images/home-page-about.webp';

import './AboutSection.css';

const AboutSection = () => {
	return (
		<section className="about-section">
			<img
				className="about-section__img"
				src={Home_about}
				alt="Richar Borja of Comfy Air with a home air conditioning unit"
			/>
			<div className="home-about_content">
				<h2 className="reg-text lg-text">Welcome to ComfyAir</h2>
				<p className="md-text light-text my-4">
					Heating and air conditioning installation and repair
					company
				</p>
				<p className="sm-text light-text my-4">
					At ComfyAir we pride ourselves in our experience and
					abilities to take care of the needs and wants of every
					single of our customers. We have been operating in Salt
					Lake County for almost 20 years now and loving it!
				</p>
				<Button className="md-btn bold-text" to="/about">
					Learn More
				</Button>
			</div>
		</section>
	);
};

export default AboutSection;