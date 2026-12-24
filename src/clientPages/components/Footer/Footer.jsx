import { Link } from 'react-router-dom';
import FooterBg from '../../../images/footer-bghd-img.webp';
import Logo from '../../../images/Logo-nobg.png';
import { useLanguage } from '../../../i18n/LanguageContext';

import './Footer.css';

const Footer = () => {
	const { t } = useLanguage();
	return (
		<footer className="footer-container container-fluid position-relative">
			<div className="footer-img_container d-flex justify-content-center position-relative">
				<img
					className="position-relative"
					width="40%"
					src={FooterBg}
					alt=""
					aria-hidden="true"
				/>
			</div>
			<div className="footer-content_container">
				<div className="footer-content_row row">
					<div className="footer-content col">
						<img
							className="footer-logo img-fluid"
							src={Logo}
							alt={t('heatCold.logoAlt')}
						/>
						<h2 className="lg-text reg-text mb-5">
							{t('footer.tagline1')} <br />
							{t('footer.tagline2')}
						</h2>
						<div className="d-flex my-3">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="24"
								height="24"
								fill="#09aeb8"
								className="bi bi-envelope-fill"
								viewBox="0 0 16 16"
								aria-hidden="true">
								<path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414.05 3.555ZM0 4.697v7.104l5.803-3.558L0 4.697ZM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-657-4.027L8 9.586l-1.239-.757Zm3.436-.586L16 11.801V4.697l-5.803 3.546Z" />
							</svg>
							<h4 className="footer-email md-text reg-text ms-3">
								{t('footer.email')}:{' '}
								<a href="mailto:comfyair@gmail.com">comfyair@gmail.com</a>
							</h4>
						</div>
						<div className="d-flex my-3">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="24"
								height="24"
								fill="#09aeb8"
								className="bi bi-telephone-fill mt-3"
								viewBox="0 0 16 16"
								aria-hidden="true">
								<path
									fillRule="evenodd"
									d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 0 1-7.01-4.42 18.634 18.634 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.511z"
								/>
							</svg>
							<h4 className="footer-phone md-text reg-text ms-3 mt-3">
								{t('footer.phone')}:{' '}
								<a href="tel:+18016886619">(801) 688-6619</a>
							</h4>
						</div>
						<p className="md-text reg-text">{t('footer.hours')}</p>
					</div>
					<div className="footer-content_right col mt-5">
						<h2 className="lg-text reg-text">{t('footer.quickLinks')}</h2>
						<div className="d-flex w-100 justify-content-end">
							<div className="d-flex my-3">
								<ul className="footer-ul">
									<li>
										<Link className="footer-links" to="/">
											{t('nav.home')}
										</Link>
									</li>
									<li>
										<Link className="footer-links" to="/about">
											{t('nav.about')}
										</Link>
									</li>
									<li>
										<Link className="footer-links" to="/services-cooling">
											{t('nav.services')}
										</Link>
									</li>
									<li>
										<Link className="footer-links" to="/contact">
											{t('nav.contact')}
										</Link>
									</li>
								</ul>
							</div>
							<div className="d-flex my-3">
								<ul className="footer-ul">
									<li>
										<Link className="footer-links" to="/services-cooling">
											{t('services.coolingTitle')}
										</Link>
									</li>
									<li>
										<Link className="footer-links" to="/services-heating">
											{t('services.heatingTitle')}
										</Link>
									</li>
									<li>
										<Link className="footer-links" to="/services-maintenance">
											{t('services.maintenanceTitle')}
										</Link>
									</li>
									<li>
										<Link className="footer-links" to="/services-diagnostics">
											{t('services.diagnosticsTitle')}
										</Link>
									</li>
								</ul>
							</div>
						</div>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;