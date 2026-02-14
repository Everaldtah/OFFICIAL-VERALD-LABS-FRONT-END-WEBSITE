import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroSection from './sections/HeroSection';
import ThreatMapSection from './sections/ThreatMapSection';
import AgentGridSection from './sections/AgentGridSection';
import AutonomousResponseSection from './sections/AutonomousResponseSection';
import IntelligenceFeedSection from './sections/IntelligenceFeedSection';
import PredictiveDefenseSection from './sections/PredictiveDefenseSection';
import DeploymentConsoleSection from './sections/DeploymentConsoleSection';
import ComplianceTrustSection from './sections/ComplianceTrustSection';
import CTASection from './sections/CTASection';
import ProductsPage from './pages/ProductsPage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import DashboardPage from './pages/DashboardPage';
import './App.css';

type Page = 'home' | 'products' | 'services' | 'about' | 'contact' | 'dashboard';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
  };

  return (
    <div className="relative min-h-screen bg-navy text-slate-50 overflow-x-hidden">
      {/* Grain Overlay */}
      <div className="grain-overlay" />
      
      {/* Animated Background */}
      <div className="fixed inset-0 gradient-mesh -z-10" />
      
      {/* Glow Orbs */}
      <div className="fixed top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-[120px] -z-10 animate-pulse-glow" />
      <div className="fixed bottom-1/4 right-1/4 w-80 h-80 bg-violet-600/15 rounded-full blur-[100px] -z-10 animate-pulse-glow animation-delay-200" />
      
      {/* Navigation */}
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />
      
      {/* Main Content */}
      <main className="relative">
        {currentPage === 'home' && (
          <div className="animate-fade-in">
            <HeroSection />
            <ThreatMapSection />
            <AgentGridSection />
            <AutonomousResponseSection />
            <IntelligenceFeedSection />
            <PredictiveDefenseSection />
            <DeploymentConsoleSection />
            <ComplianceTrustSection />
            <CTASection onNavigate={navigateTo} />
          </div>
        )}
        
        {currentPage === 'products' && (
          <div className="animate-fade-in">
            <ProductsPage />
          </div>
        )}
        
        {currentPage === 'services' && (
          <div className="animate-fade-in">
            <ServicesPage />
          </div>
        )}
        
        {currentPage === 'about' && (
          <div className="animate-fade-in">
            <AboutPage />
          </div>
        )}
        
        {currentPage === 'contact' && (
          <div className="animate-fade-in">
            <ContactPage />
          </div>
        )}
        
        {currentPage === 'dashboard' && (
          <div className="animate-fade-in">
            <DashboardPage />
          </div>
        )}
      </main>
      
      {/* Footer */}
      <Footer onNavigate={navigateTo} />
    </div>
  );
}

export default App;
