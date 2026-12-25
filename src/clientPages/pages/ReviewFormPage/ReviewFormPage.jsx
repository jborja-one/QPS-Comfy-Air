import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../../../images/Logo-nobg.png';
import { useLanguage } from '../../../i18n/LanguageContext';
import { usePageTitle } from '../../../shared/hooks/usePageTitle';
import './ReviewFormPage.css';

// Reviews go to Richar by email for now; he approves which ones get
// published in the Reviews section. Product embed replaces this later.
const BUSINESS_EMAIL = 'richarborja@gmail.com';

function ReviewPage() {
	const { t } = useLanguage();
	usePageTitle('titles.reviews');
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
			`New review (${rating}/5) - ${fullName}`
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
				<Link to="/" aria-label={t('review.homeLabel')}>
					<img
						className="review-logo"
						src={Logo}
						alt={t('heatCold.logoAlt')}
					/>
				</Link>
				<h1 className="review-header_title">
					<span className="thank-you bold-text">{t('review.thankYou')}</span>
					<span className="lg-text bold-text">{t('review.forWorking')}</span>
				</h1>
			</header>

			<div className="review-body">
				<h2 className="lg-text bold-text text-center">{t('review.loveHear')}</h2>
				<p className="lg-text bold-text text-center review-body__sub">
					{t('review.tellUs')}
				</p>
			</div>

			{submitted ? (
				<p className="text-center review-submitted" role="status">
					{t('review.submitted')}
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
								placeholder={t('contact.fullName')}
								required
							/>
							<label htmlFor="reviewName">{t('contact.fullName')}</label>
						</div>
						<div className="form-floating">
							<select
								name="service"
								value={service}
								onChange={onChange}
								className="form-select form-input"
								id="reviewService"
								aria-label={t('contact.selectService')}
								required>
								<option value="">{t('review.helpedWith')}</option>
								<option value="Cooling Systems">{t('contact.cooling')}</option>
								<option value="Heating Systems">{t('contact.heating')}</option>
								<option value="Maintenance & Repair">
									{t('contact.maintenance')}
								</option>
								<option value="Diagnostic Service">
									{t('contact.diagnostics')}
								</option>
							</select>
							<label htmlFor="reviewService">{t('contact.selectService')}</label>
						</div>
						<div className="form-floating">
							<select
								className="form-select form-input"
								name="rating"
								onChange={onChange}
								value={rating}
								id="reviewRating"
								aria-label={t('review.yourRating')}
								required>
								<option value="">{t('review.howDid')}</option>
								<option value="5">{t('review.stars5')}</option>
								<option value="4">{t('review.stars4')}</option>
								<option value="3">{t('review.stars3')}</option>
								<option value="2">{t('review.stars2')}</option>
								<option value="1">{t('review.star1')}</option>
							</select>
							<label htmlFor="reviewRating">{t('review.yourRating')}</label>
						</div>
					</div>
					<div className="form-floating">
						<textarea
							className="form-control form-input review-textarea"
							name="review"
							value={review}
							onChange={onChange}
							placeholder={t('contact.messagePlaceholder')}
							id="reviewText"
							required></textarea>
						<label htmlFor="reviewText">{t('review.feedback')}</label>
					</div>
					<div className="review-form__submit">
						<button type="submit" className="lg-btn bold-text">
							{t('contact.submit')}
						</button>
					</div>
				</form>
			)}
		</main>
	);
}

export default ReviewPage;