import WhyChooseUs from '../../components/WhyChooseUs/WhyChooseUs';
import Services from '../../components/ServiceCards/ServiceCards';
import RicharPhoto from '../../../images/richar-photo.webp';
import AboutUs from '../../../images/about-us-header.webp';
import { useLanguage } from '../../../i18n/LanguageContext';
import { usePageTitle } from '../../../shared/hooks/usePageTitle';

import './AboutPage.css';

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
	const { t } = useLanguage();
	usePageTitle('titles.about');
	const promises = t('aboutPage.promises');
	return (
		<>
			<header className="about-page-header" id="about-page-header">
				<img
					className="about-page-header__img"
					src={AboutUs}
					alt={t('aboutPage.headerAlt')}
				/>
				<h1 className="about-us-header_title bold-text">
					{t('aboutPage.title1')}
					<br />
					{t('aboutPage.title2')}
				</h1>
			</header>

			<section className="about-page_container">
				<div className="about-page_photo-wrap">
					<img
						className="about-page_richar-photo"
						src={RicharPhoto}
						alt={t('aboutPage.photoAlt')}
					/>
					<div className="about-page_img_content">
						<p className="about-page_img-text reg-text md-text">
							<span className="about-page_img-years">20</span>
							<br />
							{t('aboutPage.years')}
							<br />
							{t('aboutPage.experience')}
						</p>
					</div>
				</div>

				<div className="about-page_content-right">
					<h2 className="lg-text bold-text">{t('aboutSection.title')}</h2>
					<p className="md-text reg-text about-page_intro">
						{t('aboutSection.subtitle')}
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
							{t('aboutPage.discountTitle')}
						</h2>
						<p className="discount-text md-text light-text">
							{t('aboutPage.discountLine1')} <br />
							{t('aboutPage.discountLine2')}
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