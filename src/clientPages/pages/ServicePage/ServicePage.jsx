import { Link } from 'react-router-dom';

import ServiceMenu from '../../components/ServiceMenu/ServiceMenu';
import InfoCards from '../../components/InfoCards/InfoCards';
import ServiceHeader from '../../../images/why-choose-us.webp';
import ChooseUs from '../../../images/why-choose-us.webp';
import { servicesData } from './servicesData';
import { useLanguage } from '../../../i18n/LanguageContext';
import { usePageTitle } from '../../../shared/hooks/usePageTitle';

import './ServicePage.css';

const reasonKeys = [
    'whyChooseUs.experiencedTitle',
    'whyChooseUs.affordableTitle',
    'whyChooseUs.maintenanceTitle',
    'services.qualityBrands',
];

const CheckIcon = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        fill="#09aeb8"
        className="service-page_check"
        viewBox="0 0 16 16"
        aria-hidden="true">
        <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
    </svg>
);

function ServicePage({ serviceKey }) {
    const { t } = useLanguage();
    const service = servicesData[serviceKey];
    usePageTitle(service.titleKey);


    return (
        <>
            <header className="service-page_header">
                <img
                    className="service-page_header-img"
                    src={ServiceHeader}
                    alt=""
                    aria-hidden="true"
                />
                <h1 className="service-page_header-title bold-text">
                    {t('serviceCards.title')}
                    <br />
                    {t(service.headerKey)}
                </h1>
            </header>

            <div className="service-page_layout">
                <aside>
                    <ServiceMenu />
                </aside>
                <main className="service-page_main">
                    <div className="service-page_intro">
                        <img
                            className="service-page_intro-img"
                            src={service.image}
                            alt={t(service.altKey)}
                        />
                        <div>
                            <h2 className="service-page_content-title reg-text">
                                {t(service.titleKey)}
                            </h2>
                            <p className="sm-text light-text service-page_content-text">
                                {t(service.textKey)}
                            </p>
                        </div>
                    </div>

                    <section className="service-choose-us">
                        <h2 className="service-choose-us_title reg-text">
                            {t('whyChooseUs.title')}
                        </h2>
                        <div className="service-choose-us_content">
                            <ul className="service-choose-us_list">
                                {reasonKeys.map((reasonKey) => (
                                    <li className="service-choose-us_item" key={reasonKey}>
                                        <CheckIcon />
                                        <h3 className="md-text reg-text">{t(reasonKey)}</h3>
                                    </li>
                                ))}
                            </ul>
                            <img
                                className="service-choose-us_img"
                                src={ChooseUs}
                                alt={t('contact.headerAlt')}
                            />
                        </div>
                    </section>

                    <div className="service-page_cta">
                        <Link className="lg-btn bold-text" to="/contact#quote">
                            {t('nav.freeQuote')}
                        </Link>
                    </div>
                </main>
            </div>

            <InfoCards />
        </>
    );
}

export default ServicePage;

