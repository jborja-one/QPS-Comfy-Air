import React from 'react';

import './Reviews.css';

// Real customer reviews only. Add entries as Richar collects them:
// { id, fullName, service, rating, review }
const reviews = [];

const Star = () => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="30"
		height="30"
		fill="#e0cc81"
		className="bi bi-star-fill"
		viewBox="0 0 16 16"
		aria-hidden="true">
		<path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
	</svg>
);

const Reviews = () => {
	if (reviews.length === 0) return null;

	return (
		<div className="container-fluid ms-5 mt-100">
			<div className="position-relative">
				<h2
					className="lg-text reg-text position-relative"
					style={{ fontSize: '3.5rem' }}
					data-aos="fade-up"
					data-aos-duration="3000"
					data-aos-easing="ease-in-back">
					What Our Customers
					<span className="bold-text"> Have to Say</span>
				</h2>
			</div>
			<div
				id="carouselExampleControls"
				className="carousel slide mt-60"
				data-bs-ride="carousel">
				<div className="carousel-inner">
					{reviews.map((review, i) => (
						<div
							className={
								i === 0
									? 'carousel-item active'
									: 'carousel-item'
							}
							key={review.id}>
							<div className="d-flex align-items-center">
								<h3
									className="lg-text bold-text mb-2 me-5"
									style={{
										color: 'black',
										textDecoration: 'none',
									}}>
									{review.fullName}
								</h3>
							</div>
							<p
								className="md-text light-text mb-4"
								style={{
									color: 'black',
									textDecoration: 'none',
								}}>
								{review.service}
							</p>
							<div
								className="mb-4"
								role="img"
								aria-label={`Rated ${review.rating} out of 5`}>
								{Array.from({ length: review.rating }).map(
									(_, starIndex) => (
										<Star key={starIndex} />
									)
								)}
							</div>
							<p
								className="md-text light-text"
								style={{
									color: 'black',
									textDecoration: 'none',
								}}>
								{review.review}
							</p>
						</div>
					))}
				</div>
				<button
					className="carousel-control-prev"
					type="button"
					data-bs-target="#carouselExampleControls"
					data-bs-slide="prev">
					<span
						className="carousel-control-prev-icon"
						aria-hidden="true"></span>
					<span className="visually-hidden">Previous</span>
				</button>
				<button
					className="carousel-control-next"
					type="button"
					data-bs-target="#carouselExampleControls"
					data-bs-slide="next">
					<span
						className="carousel-control-next-icon"
						aria-hidden="true"></span>
					<span className="visually-hidden">Next</span>
				</button>
			</div>
		</div>
	);
};

export default Reviews;