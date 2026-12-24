import React, { useState } from 'react';

import WhyChooseUs from '../../components/WhyChooseUs/WhyChooseUs';
import InfoCards from '../../components/InfoCards/InfoCards';
import MainNav from '../../../shared/components/Navigation/MainNav';
import Button from '../../../shared/components/FormElements/Button';

import ContactHeader from '../../../images/contact-header.webp';
import User from '../../../images/user.webp';
import './ContactPage.css';

// Richar's email for quote requests. The product quote-form embed
// replaces this whole submit handler later.
const BUSINESS_EMAIL = 'richarborja@gmail.com';

function ContactPage() {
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
			`Quote request: ${service} — ${fullName}`
		);
		const body = encodeURIComponent(
			`Name: ${fullName}\nPhone: ${phoneNumber}\nEmail: ${email}\nService: ${service}\n\n${message}`
		);
		window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
		setNotice('Opening your email app to send the request…');
	};

	return (
		<>
			<header className="contact-header">
				<img
					className="contact-header__img"
					src={ContactHeader}
					alt="Comfy Air technician at work"
				/>
				<h1 className="contact-header_title bold-text">
					Contact Us
				</h1>
				<div className="main-nav__container">
					<MainNav />
				</div>
			</header>

			<section className="contact-layout">
				<div className="contact-intro">
					<h2 className="lg-text reg-text">
						Let us help you make the right decision
					</h2>
					<p className="md-text light-text contact-intro__text">
						We offer installation services for A/C and heating
						systems, as well as repairs and diagnostic services.
						We are here to help you with any questions you may
						have.
					</p>
					<div className="contact-user">
						<img
							className="contact-user__img"
							src={User}
							alt="Richar Borja, owner of Comfy Air"
						/>
						<h3 className="md-text reg-text">Richar Borja</h3>
						<p className="sm-text reg-text">Owner</p>
					</div>
				</div>

				<div className="contact-form-wrap">
					<h2 className="lg-text reg-text text-center">
						Get a Free Quote
					</h2>
					<p className="md-text light-text text-center contact-form__subtitle">
						To request a service call please fill out the form
						below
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
									placeholder="Full Name"
									required
								/>
								<label htmlFor="floatingInput">
									Full Name
								</label>
							</div>
							<div className="form-floating">
								<input
									type="tel"
									name="phoneNumber"
									value={phoneNumber}
									onChange={handleChange}
									className="form-control form-input"
									id="floatingPhone"
									placeholder="Enter Your Phone Number"
									required
								/>
								<label htmlFor="floatingPhone">
									Phone Number
								</label>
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
									placeholder="Email"
									required
								/>
								<label htmlFor="floatingEmail">
									Email Address
								</label>
							</div>
							<div className="form-floating">
								<select
									name="service"
									value={service}
									onChange={handleChange}
									className="form-control form-input"
									id="floatingSelect"
									aria-label="Select a service"
									required>
									<option value="">
										What do you need help with?
									</option>
									<option value="cooling">Cooling</option>
									<option value="heating">Heating</option>
									<option value="maintenance">
										Maintenance &amp; Repair
									</option>
									<option value="diagnostic">
										Diagnostics
									</option>
								</select>
								<label htmlFor="floatingSelect">
									Select a Service
								</label>
							</div>
						</div>
						<div className="form-floating">
							<textarea
								className="form-control form-input"
								name="message"
								value={message}
								onChange={handleChange}
								placeholder="Your Message Here ..."
								id="floatingTextarea"
								required></textarea>
							<label htmlFor="floatingTextarea">
								How can we help? ...
							</label>
						</div>
						{notice && (
							<p className="contact-form__notice" role="status">
								{notice}
							</p>
						)}
						<div className="contact-form__submit">
							<Button className="md-btn" type="submit">
								Submit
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