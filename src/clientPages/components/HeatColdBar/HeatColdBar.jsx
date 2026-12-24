import React from 'react';

import Logo from '../../../images/Logo-nobg.png';
import { useLanguage } from '../../../i18n/LanguageContext';

import './HeatColdBar.css';

const HeatColdBar = () => {
	const { t } = useLanguage();
	return (
		<div className="container-fluid hot-cold_container d-flex justify-content-between align-items-center px-0">
			<div className="hot-cold_content first-box">
				<p className="sm-text light-text">{t('heatCold.coolingLabel')}</p>
				<h2 className="hot-cold_title reg-text lg-text">
					{t('heatCold.coolingTitle')}
				</h2>
			</div>
			<div>
				<img className="banner-logo" src={Logo} alt={t('heatCold.logoAlt')} />
			</div>
			<div className="hot-cold_content">
				<p className="sm-text light-text">{t('heatCold.heatingLabel')}</p>
				<h2 className="hot-cold_title reg-text lg-text">
					{t('heatCold.heatingTitle')}
				</h2>
			</div>
		</div>
	);
};

export default HeatColdBar;