import Button from '../../../shared/components/FormElements/Button';
import InfoCards from '../../components/InfoCards/InfoCards';
import AboutSection from '../../components/AboutSection/AboutSection';
import Services from '../../components/ServiceCards/ServiceCards';
import WhyChooseUs from '../../components/WhyChooseUs/WhyChooseUs';

import Home_img from '../../../images/home-img.webp';

import './HomePage.css';
import HeatColdBar from '../../components/HeatColdBar/HeatColdBar';
import { useLanguage } from '../../../i18n/LanguageContext';
import { usePageTitle } from '../../../shared/hooks/usePageTitle';
import Reviews from '../Reviews/Reviews';

const HomePage = () => {
	usePageTitle('titles.home');
	const { t } = useLanguage();
	return (
		<div>
			<div className="">
				<div className="header-img_container position-relative">
					<img
						className="home-hero-img"
						src={Home_img}
						alt={t('home.heroAlt')}
					/>
					<h2 className="home-header_title position-absolute bold-text">
						{t('home.heroTitle1')} <br /> {t('home.heroTitle2')} <br /> {t('home.heroTitle3')}
					</h2>
					<div className="header-btn_container position-absolute">
						<Button className="btn" to="/contact#quote">
							<p className="bold-text">{t('nav.freeQuote')}</p>
						</Button>
					</div>
				</div>
			</div>
			<InfoCards />
			<AboutSection />
			<Services />
			<WhyChooseUs />
			<HeatColdBar />
			<Reviews />
		</div>
	);
};

export default HomePage;


