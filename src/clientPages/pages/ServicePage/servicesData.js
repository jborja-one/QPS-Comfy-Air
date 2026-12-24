import CoolingImg from '../../../images/services-ac.webp';
import HeatingImg from '../../../images/services-heating.webp';
import DiagnosticsImg from '../../../images/services-diagnostics.webp';
import MaintenanceImg from '../../../images/services-maintenance.webp';

export const servicesData = {
    cooling: {
        headerKey: 'services.coolingHeader',
        titleKey: 'services.coolingTitle',
        image: CoolingImg,
        altKey: 'services.coolingAlt',
        textKey: 'services.coolingText',
    },
    heating: {
        headerKey: 'services.heatingHeader',
        titleKey: 'services.heatingTitle',
        image: HeatingImg,
        altKey: 'services.heatingAlt',
        textKey: 'services.heatingText',
    },
    diagnostics: {
        headerKey: 'services.diagnosticsHeader',
        titleKey: 'services.diagnosticsTitle',
        image: DiagnosticsImg,
        altKey: 'services.diagnosticsAlt',
        textKey: 'services.diagnosticsText',
    },
    maintenance: {
        headerKey: 'services.maintenanceHeader',
        titleKey: 'services.maintenanceTitle',
        image: MaintenanceImg,
        altKey: 'services.maintenanceAlt',
        textKey: 'services.maintenanceText',
    },
};