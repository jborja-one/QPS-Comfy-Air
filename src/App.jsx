import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import HomePage from './clientPages/pages/HomePage/HomePage';
import AboutPage from './clientPages/pages/AboutPage/AboutPage';
import ServiceCoolingPage from './clientPages/pages/ServiceCoolingPage/ServiceCoolingPage';
import ServiceDiagnosticPage from './clientPages/pages/ServiceDiagnosticPage/ServiceDiagnosticPage';
import ServiceHeatingPage from './clientPages/pages/ServiceHeatingPage/ServiceHeatingPage';
import ServiceMaintenancePage from './clientPages/pages/ServiceMaintenancePage/ServiceMaintenancePage';
import ReviewFormPage from './clientPages/pages/ReviewFormPage/ReviewFormPage';
import ContactPage from './clientPages/pages/ContactPage/ContactPage';

import Footer from './clientPages/components/Footer/Footer';

import './App.css';

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<HomePage />} />
				<Route path="/about" element={<AboutPage />} />
				<Route path="/services-cooling" element={<ServiceCoolingPage />} />
				<Route path="/services-diagnostics" element={<ServiceDiagnosticPage />} />
				<Route path="/services-heating" element={<ServiceHeatingPage />} />
				<Route path="/services-maintenance" element={<ServiceMaintenancePage />} />
				<Route path="/contact" element={<ContactPage />} />
				<Route path="/reviews" element={<ReviewFormPage />} />
				<Route path="*" element={<Navigate to="/" replace />} />
			</Routes>
			<Footer />
		</BrowserRouter>
	);
}

export default App;