import React, { useState } from 'react';

import WhyChooseUs from '../../components/WhyChooseUs/WhyChooseUs';
import InfoCards from '../../components/InfoCards/InfoCards';
import MainNav from '../../../shared/components/Navigation/MainNav';
import Button from '../../../shared/components/FormElements/Button';

import ContactHeader from '../../../images/contact-header.jpeg';
import User from '../../../images/user.jpeg';
import './ContactPage.css';

// TODO: Richar's business email. Until set, the form asks visitors to call
// instead of pretending the message was sent. The product quote-form embed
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

		if (!BUSINESS_EMAIL) {
			setNotice(
				'Online requests are being set up — please call us and we will take care of you right away.'
			);
			return;
		}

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
			<div className="header-container position-relative">
				<div className="header-img_container">
					<img
						className="img-fluid"
						src={ContactHeader}
						alt="Comfy Air technician at work"
					/>
					<h1 className="contact-header_title position-absolute bold-text">
						Contact Us
					</h1>
				</div>
				<div className="main-nav__container position-absolute">
					<MainNav />
				</div>
			</div>
			<div className="container mt-5">
				<div className="row">
					<div className="col-md-4">
						<h3 className="lg-text reg-text">
							Let us help you make the right decision
						</h3>
						<h5 className="md-text light-text mt-5">
							We offer installation services for A/C and heating
							systems, as well as repairs and diagnostic
							services. We are here to help you with any questions
							you may have.
						</h5>
						<div className="container contact-user_img">
							<img
								className="img-fluid"
								src={User}
								alt="Richar Borja, owner of Comfy Air"
							/>
							<div className="container text-center">
								<h2 className="md-text reg-text">
									Richar Borja
								</h2>
								<h4 className="sm-text reg-text mt-2">Owner</h4>
							</div>
						</div>
					</div>
					<div className="col-md-8">
						<div>
							<h4 className="lg-text reg-text text-center mb-3">
								Get a Free Quote
							</h4>
							<h3 className="md-text light-text text-center footer-form_subtitle mb-3">
								To request a service call please fill out the
								form below
							</h3>
							<form onSubmit={handleSubmit}>
								<div className="d-flex w-100 justify-content-between">
									<div className="form-floating w-100 mx-1">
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
									<div className="form-floating w-100 mx-1">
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
								<div className="d-flex w-100 justify-content-between">
									<div className="form-floating my-4 w-100 mx-1">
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
									<div className="form-floating my-4 w-100 mx-1">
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
											<option value="cooling">
												Cooling
											</option>
											<option value="heating">
												Heating
											</option>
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
								<div className="form-floating w-100">
									<textarea
										className="form-control form-input w-100"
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
									<p className="mt-3" role="status">
										{notice}
									</p>
								)}
								<div className="footer-btn">
									<Button
										className="footer-btn md-btn mt-3"
										type="submit">
										<p>Submit</p>
									</Button>
								</div>
							</form>
						</div>
					</div>
				</div>
			</div>
			<InfoCards />
			<WhyChooseUs />
		</>
	);
}

export default ContactPage;