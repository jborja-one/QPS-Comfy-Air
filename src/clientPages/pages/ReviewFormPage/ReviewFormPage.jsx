import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../../../images/Logo-nobg.png';
import './ReviewFormPage.css';

// Reviews go to Richar by email for now; he approves which ones get
// published in the Reviews section. Product embed replaces this later.
const BUSINESS_EMAIL = 'richarborja@gmail.com';

function ReviewPage() {
	const [reviewData, setReviewData] = useState({
		fullName: '',
		rating: '',
		service: '',
		review: '',
	});
	const [submitted, setSubmitted] = useState(false);

	const { fullName, rating, service, review } = reviewData;

	const onChange = (e) => {
		setReviewData((prevState) => ({
			...prevState,
			[e.target.name]: e.target.value,
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();

		const subject = encodeURIComponent(
			`New review (${rating}/5) — ${fullName}`
		);
		const body = encodeURIComponent(
			`Name: ${fullName}\nService: ${service}\nRating: ${rating}/5\n\n${review}`
		);
		window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
		setSubmitted(true);
	};

	return (
		<main className="review-container">
			<header className="review-header">
				<Link to="/" aria-label="Comfy Air home">
					<img
						className="review-logo"
						src={Logo}
						alt="Comfy Air Logo"
					/>
				</Link>
				<h1 className="review-header_title">
					<span className="thank-you bold-text">Thank You!</span>
					<span className="lg-text bold-text">
						for working with us
					</span>
				</h1>
			</header>

			<div className="review-body">
				<h2 className="lg-text bold-text text-center">
					We always love to hear from you
				</h2>
				<p className="lg-text bold-text text-center review-body__sub">
					Tell us how we did...
				</p>
			</div>

			{submitted ? (
				<p className="text-center review-submitted" role="status">
					Thank you! Your email app should open to send your
					review — just press send there.
				</p>
			) : (
				<form className="review-form" onSubmit={handleSubmit}>
					<div className="review-form__fields">
						<div className="form-floating">
							<input
								type="text"
								name="fullName"
								value={fullName}
								onChange={onChange}
								className="form-control form-input"
								id="reviewName"
								placeholder="Full Name"
								required
							/>
							<label htmlFor="reviewName">Full Name</label>
						</div>
						<div className="form-floating">
							<select
								name="service"
								value={service}
								onChange={onChange}
								className="form-select form-input"
								id="reviewService"
								aria-label="Select a service"
								required>
								<option value="">
									What did we help you with?
								</option>
								<option value="Cooling Systems">Cooling</option>
								<option value="Heating Systems">Heating</option>
								<option value="Maintenance & Repair">
									Maintenance &amp; Repair
								</option>
								<option value="Diagnostic Service">
									Diagnostics
								</option>
							</select>
							<label htmlFor="reviewService">
								Select a Service
							</label>
						</div>
						<div className="form-floating">
							<select
								className="form-select form-input"
								name="rating"
								onChange={onChange}
								value={rating}
								id="reviewRating"
								aria-label="Your rating"
								required>
								<option value="">How did we do?</option>
								<option value="5">5 stars — Excellent</option>
								<option value="4">4 stars — Great</option>
								<option value="3">3 stars — Okay</option>
								<option value="2">2 stars — Poor</option>
								<option value="1">1 star — Bad</option>
							</select>
							<label htmlFor="reviewRating">Your Rating</label>
						</div>
					</div>
					<div className="form-floating">
						<textarea
							className="form-control form-input review-textarea"
							name="review"
							value={review}
							onChange={onChange}
							placeholder="Your Message Here ..."
							id="reviewText"
							required></textarea>
						<label htmlFor="reviewText">
							We appreciate your feedback!
						</label>
					</div>
					<div className="review-form__submit">
						<button type="submit" className="lg-btn bold-text">
							Submit
						</button>
					</div>
				</form>
			)}
		</main>
	);
}

export default ReviewPage;