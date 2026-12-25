import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import HomePage from './clientPages/pages/HomePage/HomePage';
import AboutPage from './clientPages/pages/AboutPage/AboutPage';
import ServicePage from './clientPages/pages/ServicePage/ServicePage';
import ReviewFormPage from './clientPages/pages/ReviewFormPage/ReviewFormPage';
import ContactPage from './clientPages/pages/ContactPage/ContactPage';
import Footer from './clientPages/components/Footer/Footer';
import ScrollToTop from './shared/components/ScrollToTop';
import MainNav from './shared/components/Navigation/MainNav';
import CallBar from './clientPages/components/CallBar/CallBar';

function App() {
	return (
		<BrowserRouter>
			<ScrollToTop />
			<MainNav />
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
			<CallBar />
		</BrowserRouter>
	);
}

export default App;