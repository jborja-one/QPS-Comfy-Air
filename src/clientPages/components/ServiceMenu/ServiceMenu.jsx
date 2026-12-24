import React from 'react';
import { NavLink } from 'react-router-dom';
import User from '../../../images/user.webp';
import { useLanguage } from '../../../i18n/LanguageContext';

import './ServiceMenu.css';

const menuItems = [
	{ to: '/services-cooling', labelKey: 'services.coolingTitle' },
	{ to: '/services-heating', labelKey: 'services.heatingTitle' },
	{ to: '/services-maintenance', labelKey: 'services.maintenanceTitle' },
	{ to: '/services-diagnostics', labelKey: 'services.diagnosticsTitle' },
];

function ServicesMenu() {
	const { t } = useLanguage();
	return (
		<div className="services-menu">
			<nav className="menu-container" aria-label={t('nav.services')}>
				{menuItems.map((item) => (
					<NavLink
						key={item.to}
						className={({ isActive }) =>
							isActive
								? 'services-menu_links menu-active'
								: 'services-menu_links'
						}
						to={item.to}>
						<span>{t(item.labelKey)}</span>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="16"
							height="16"
							fill="currentColor"
							viewBox="0 0 16 16"
							aria-hidden="true">
							<path
								fillRule="evenodd"
								d="M3.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L9.293 8 3.646 2.354a.5.5 0 0 1 0-.708z"
							/>
							<path
								fillRule="evenodd"
								d="M7.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L13.293 8 7.646 2.354a.5.5 0 0 1 0-.708z"
							/>
						</svg>
					</NavLink>
				))}
			</nav>
			<div className="services-menu_img">
				<img src={User} alt={t('aboutPage.photoAlt')} />
				<h2 className="md-text reg-text">Richar Borja</h2>
				<p className="sm-text reg-text">{t('contact.owner')}</p>
			</div>
		</div>
	);
}

export default ServicesMenu;