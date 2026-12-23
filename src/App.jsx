import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import HomePage from './clientPages/pages/HomePage/HomePage';
import AboutPage from './clientPages/pages/AboutPage/AboutPage';
import ServiceCoolingPage from './clientPages/pages/ServiceCoolingPage/ServiceCoolingPage';
import ServiceDiagnosticPage from './clientPages/pages/ServiceDiagnosticPage/ServiceDiagnosticPage';
import ServiceHeatingPage from './clientPages/pages/ServiceHeatingPage/ServiceHeatingPage';
import ServiceMaintenancePage from './clientPages/pages/ServiceMaintenancePage/ServiceMaintenancePage';
import ServicePage from './clientPages/pages/ServicePage/ServicePage';
import ReviewFormPage from './clientPages/pages/ReviewFormPage/ReviewFormPage';
import ContactPage from './clientPages/pages/ContactPage/ContactPage';
import Footer from './clientPages/components/Footer/Footer';

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<HomePage />} />
				<Route path="/about" element={<AboutPage />} />
				<Route path="/services-cooling" element={<ServicePage serviceKey="cooling" />} />
				<Route path="/services-heating" element={<ServicePage serviceKey="heating" />} />
				<Route path="/services-diagnostics" element={<ServicePage serviceKey="diagnostics" />} />
				<Route path="/services-maintenance" element={<ServicePage serviceKey="maintenance" />} />
				<Route path="/contact" element={<ContactPage />} />
				<Route path="/reviews" element={<ReviewFormPage />} />
				<Route path="*" element={<Navigate to="/" replace />} />
			</Routes>
			<Footer />
		</BrowserRouter>
	);
}

export default App;