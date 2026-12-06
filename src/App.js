import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/HomePage';
import Capabilities from './pages/CapabilitiesPage';
import CapabilityDetail from './pages/CapabilityDetail';
import Industries from './pages/IndustriesPage';
import IndustryDetail from './pages/IndustryDetail';
import UseCases from './pages/UseCasesPage';
import UseCaseDetail from './pages/UseCaseDetail';
import UseCaseCaseDetail from './pages/UseCaseCaseDetail';
import Insights from './pages/InsightsPage';
import InsightDetail from './pages/InsightDetail';
import About from './pages/AboutPage';
import Philosophy from './pages/PhilosophyPage';
import Contact from './pages/ContactPage';
import Careers from './pages/Careers';
import CareersApply from './pages/CareersApply';
import OfferingPage from './pages/OfferingPage';
import ProductsPage from './pages/ProductsPage';
import { Toaster } from './components/ui/toaster';
import Seo from './components/Seo';
import ScrollReveal from './components/ScrollReveal';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <div key={location.pathname} className="ei8-page-transition">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/capabilities" element={<Capabilities />} />
        <Route path="/capabilities/:slug" element={<CapabilityDetail />} />
        <Route path="/services/:slug" element={<OfferingPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/industries/:slug" element={<IndustryDetail />} />
        <Route path="/use-cases" element={<UseCases />} />
        <Route path="/use-cases/:slug" element={<UseCaseDetail />} />
        <Route path="/use-cases/:slug/:caseSlug" element={<UseCaseCaseDetail />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/insights/:slug" element={<InsightDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/philosophy" element={<Philosophy />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/careers/apply" element={<CareersApply />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-white">
        <Seo />
        <ScrollReveal />
        <Navbar />
        <main className="site-main flex-grow">
          <AnimatedRoutes />
        </main>
        <Footer />
        <Toaster />
      </div>
    </BrowserRouter>
  );
}

export default App;
