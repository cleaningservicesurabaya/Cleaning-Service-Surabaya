import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PackagesSection } from './components/PackagesSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { InstallAppBanner } from './components/InstallAppBanner';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { QuickBookingModal } from './components/QuickBookingModal';
import { InstallPwaModal } from './components/InstallPwaModal';
import { LegalModal } from './components/LegalModal';
import { usePwaInstall } from './hooks/usePwaInstall';
import { ServicePackage } from './data/services';

export function App() {
  const { canPromptNatively, isInstalled, isIOS, triggerNativeInstall } = usePwaInstall();

  const [selectedPkg, setSelectedPkg] = useState<ServicePackage | null>(null);
  const [selectedPestFocus, setSelectedPestFocus] = useState<string>('Kecoa');
  const [installModalOpen, setInstallModalOpen] = useState(false);
  const [legalTab, setLegalTab] = useState<'privacy' | 'terms' | null>(null);

  // Allow direct hash links (#privacy / #terms) to open legal modal
  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === '#privacy') setLegalTab('privacy');
      if (window.location.hash === '#terms') setLegalTab('terms');
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const handleCloseLegal = () => {
    setLegalTab(null);
    if (window.location.hash === '#privacy' || window.location.hash === '#terms') {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar
        onOpenInstallModal={() => setInstallModalOpen(true)}
        onOpenLegal={(tab) => setLegalTab(tab)}
        isInstalled={isInstalled}
      />

      <main className="flex-1">
        <Hero
          onOpenInstallModal={() => setInstallModalOpen(true)}
          isInstalled={isInstalled}
        />

        <PackagesSection
          onSelectPackageForBooking={(pkg, focus) => {
            setSelectedPkg(pkg);
            setSelectedPestFocus(focus);
          }}
        />

        <AboutSection />

        <ContactSection />

        <InstallAppBanner
          onOpenInstallModal={() => setInstallModalOpen(true)}
          isInstalled={isInstalled}
        />
      </main>

      <Footer
        onOpenLegal={(tab) => setLegalTab(tab)}
        onOpenInstallModal={() => setInstallModalOpen(true)}
        isInstalled={isInstalled}
      />

      <FloatingWhatsApp />

      {/* Interactive Modals */}
      <QuickBookingModal
        pkg={selectedPkg}
        initialPestFocus={selectedPestFocus}
        onClose={() => setSelectedPkg(null)}
      />

      <InstallPwaModal
        isOpen={installModalOpen}
        onClose={() => setInstallModalOpen(false)}
        canPromptNatively={canPromptNatively}
        isInstalled={isInstalled}
        isIOS={isIOS}
        onTriggerNativeInstall={triggerNativeInstall}
      />

      <LegalModal
        activeTab={legalTab}
        onChangeTab={(tab) => setLegalTab(tab)}
        onClose={handleCloseLegal}
      />
    </div>
  );
}

export default App;
