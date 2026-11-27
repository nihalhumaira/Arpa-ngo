/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ActivitiesSection } from './components/ActivitiesSection';
import { ContactSection } from './components/ContactSection';
import { DetailModal, ModalSelection } from './components/DetailModal';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { GetInvolvedModal, PathwayId } from './components/GetInvolvedModal';
import { GetInvolvedSection } from './components/GetInvolvedSection';
import { HeroSection } from './components/HeroSection';
import { ImpactSection } from './components/ImpactSection';
import { AppRoute, Navbar } from './components/Navbar';
import { NewsSection } from './components/NewsSection';
import { ProgramsSection } from './components/ProgramsSection';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { TreePlantationSection } from './components/TreePlantationSection';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { TreePlantationPage } from './pages/TreePlantationPage';

function readLocationRoute(): AppRoute {
  if (typeof window === 'undefined') {
    return 'home';
  }
  const pathname = window.location.pathname.toLowerCase();
  if (pathname.startsWith('/tree-plantation')) {
    return 'tree-plantation';
  }
  return 'home';
}

function ArpaPageContent() {
  const { t } = useLanguage();
  const [activeRoute, setActiveRoute] = useState<AppRoute>(readLocationRoute);
  const [detailSelection, setDetailSelection] =
    useState<ModalSelection | null>(null);
  const [getInvolvedOpen, setGetInvolvedOpen] = useState(false);
  const [getInvolvedPathway, setGetInvolvedPathway] =
    useState<PathwayId>('Volunteer');

  useEffect(() => {
    document.title =
      activeRoute === 'tree-plantation'
        ? t.meta.treePlantationTitle
        : t.meta.pageTitle;
  }, [activeRoute, t.meta.pageTitle, t.meta.treePlantationTitle]);

  useEffect(() => {
    const onPopState = () => {
      setActiveRoute(readLocationRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((route: AppRoute, hash?: string) => {
    if (route === 'tree-plantation') {
      window.history.pushState({}, '', '/tree-plantation');
      setActiveRoute('tree-plantation');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const targetUrl = hash ? `/${hash}` : '/';
    window.history.pushState({}, '', targetUrl);
    setActiveRoute('home');

    if (hash && hash.startsWith('#')) {
      const targetId = hash.slice(1);
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleOpenGetInvolved = (pathway: PathwayId = 'Volunteer') => {
    setGetInvolvedPathway(pathway);
    setGetInvolvedOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#202923] selection:bg-[#E9EEE8] selection:text-[#202923]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#202923] focus:text-[#FAFAF7] focus:rounded focus:text-sm focus:font-medium"
      >
        {t.meta.skipToContent}
      </a>

      <Navbar
        activeRoute={activeRoute}
        onNavigate={navigate}
        onOpenGetInvolved={() => handleOpenGetInvolved('Volunteer')}
      />

      <main id="main-content">
        {activeRoute === 'tree-plantation' ? (
          <TreePlantationPage
            onBackHome={() => navigate('home', '#home')}
          />
        ) : (
          <>
            <HeroSection
              onExploreTreePlantation={() => navigate('tree-plantation')}
            />
            <AboutSection />
            <ProgramsSection
              onSelectProgram={(id) =>
                setDetailSelection({ type: 'program', id })
              }
            />
            <TreePlantationSection
              onOpenPlatformPage={() => navigate('tree-plantation')}
            />
            <ImpactSection />
            <ActivitiesSection
              onSelectActivity={(id) =>
                setDetailSelection({ type: 'activity', id })
              }
            />
            <GallerySection />
            <NewsSection
              onSelectNews={(id) => setDetailSelection({ type: 'news', id })}
            />
            <GetInvolvedSection onOpenGetInvolved={handleOpenGetInvolved} />
            <ContactSection />
          </>
        )}
      </main>

      <Footer onNavigate={navigate} />

      <ScrollToTopButton />

      <DetailModal
        selection={detailSelection}
        onClose={() => setDetailSelection(null)}
        onOpenGetInvolved={() => handleOpenGetInvolved('Volunteer')}
      />

      <GetInvolvedModal
        isOpen={getInvolvedOpen}
        initialPathway={getInvolvedPathway}
        onClose={() => setGetInvolvedOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <ArpaPageContent />
    </LanguageProvider>
  );
}
