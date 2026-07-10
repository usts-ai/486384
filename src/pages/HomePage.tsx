import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import StatsSection from '../components/StatsSection';
import ModulesSection from '../components/ModulesSection';
import WorkflowSection from '../components/WorkflowSection';
import DashboardPreview from '../components/DashboardPreview';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#002D62] overflow-x-hidden">
      <Header />
      <main>
        <HeroSection />
        <StatsSection />
        <ModulesSection />
        <WorkflowSection />
        <DashboardPreview />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
