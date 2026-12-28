import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../../i18n/LanguageContext';
import './Reviews.css';
const GOOGLE_REVIEWS_URL = 'https://share.google/edMmEC7GLcl06NtUM';
const reviews = [
	{ name: '992 2', text: 'We were told our heater electrical board was bad by Same Day Air and quoted $2000! Richard came out and found it was just a loose wire. $100 and its fixed!' },
	{ name: 'Elena Radford', text: 'Yes. I needed my air conditioner be fixed yes as soon as possible. Richar was there for me. He checked. He is detail oriented and found the problem. He is very efficient. I am so glad I found him. I highly recommended him.' },
	{ name: 'Damon King', text: 'He was very thorough and meticulous in diagnosing and repairing the issues. I will definitely use him again.' }];
const Star = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#f5c542" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" /></svg>);
const Reviews = () => { const { t } = useLanguage(); return (<section className="reviews-section"><h2 className="lg-text reg-text text-center">{t('reviews.title')}</h2><div className="reviews-stars" role="img" aria-label={t('reviews.rating')}><Star /><Star /><Star /><Star /><Star /></div><p className="md-text reg-text text-center">{t('reviews.rating')}</p><div className="reviews-grid">{reviews.map((review) => (<article className="review-quote-card" key={review.name}><div className="reviews-stars review-card-stars"><Star /><Star /><Star /><Star /><Star /></div><p>“{review.text}”</p><strong>{review.name}</strong><span>Google review</span></article>))}</div><div className="reviews-actions"><a className="lg-btn bold-text" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noreferrer">{t('reviews.read')}</a><Link className="lg-btn bold-text" to="/reviews">{t('reviews.leave')}</Link></div></section>); };
export default Reviews;