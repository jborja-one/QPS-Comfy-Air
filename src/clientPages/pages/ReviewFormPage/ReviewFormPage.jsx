import React, { useState } from 'react';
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
		<div className="container review-container">
			<div className="review-header d-flex">
				<img src={Logo} alt="Comfy Air Logo" />
				<div className="d-flex flex-column align-items-center">
					<h1 className="review-header_title text-center">
						<span className="thank-you bold-text">
							Thank You!!!
						</span>
					</h1>
					<h1 className="lg-text bold-text">for working with us</h1>
				</div>
			</div>
			<div className="review-body">
				<h2 className="lg-text bold-text text-center">
					We always love to hear from you
				</h2>
				<h2 className="lg-text bold-text my-5 text-center">
					Tell us how we did...
				</h2>
			</div>
			{submitted ? (
				<p className="text-center my-5" role="status">
					Thank you! Your email app should open to send your review
					— just press send there.
				</p>
			) : (
				<div className="review-form">
					<form onSubmit={handleSubmit}>
						<div className="d-flex w-100 mt-5">
							<div className="form-group me-3">
								<div className="form-floating w-100">
									<input
										type="text"
										name="fullName"
										value={fullName}
										onChange={onChange}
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
									<select
										name="service"
										value={service}
										onChange={onChange}
										className="form-select form-input"
										id="floatingSelect"
										aria-label="Select a service"
										required>
										<option value="">
											What did we help you with?
										</option>
										<option value="Cooling Systems">
											Cooling
										</option>
										<option value="Heating Systems">
											Heating
										</option>
										<option value="Maintenance & Repair">
											Maintenance &amp; Repair
										</option>
										<option value="Diagnostic Service">
											Diagnostics
										</option>
									</select>
									<label htmlFor="floatingSelect">
										Select a Service
									</label>
								</div>
								<div className="form-group">
									<select
										className="form-select form-input"
										name="rating"
										onChange={onChange}
										value={rating}
										aria-label="Your rating"
										required>
										<option value="">How did we do?</option>
										<option value="5">⭐️⭐️⭐️⭐️⭐️</option>
										<option value="4">⭐️⭐️⭐️⭐️</option>
										<option value="3">⭐️⭐️⭐️</option>
										<option value="2">⭐️⭐️</option>
										<option value="1">⭐️</option>
									</select>
								</div>
							</div>
							<div className="form-group form-floating">
								<div className="form-floating">
									<textarea
										className="form-control form-input review-textarea"
										name="review"
										value={review}
										onChange={onChange}
										placeholder="Your Message Here ..."
										id="floatingTextarea"
										required></textarea>
									<label htmlFor="floatingTextarea">
										We appreciate your feedback!
									</label>
								</div>
							</div>
						</div>
						<div className="d-flex justify-content-center my-5 pb-5">
							<button type="submit" className="lg-btn">
								Submit
							</button>
						</div>
					</form>
				</div>
			)}
		</div>
	);
}

export default ReviewPage;