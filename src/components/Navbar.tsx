import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Language } from '../i18n/translations';
import { ArpaLogo } from './ArpaLogo';

export type AppRoute = 'home' | 'tree-plantation';

interface NavbarProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute, hash?: string) => void;
  onOpenGetInvolved: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeRoute,
  onNavigate,
  onOpenGetInvolved,
}) => {
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (activeRoute !== 'home') {
      setActiveSection('');
      return;
    }

    const sectionIds = t.nav.links.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeRoute, t.nav.links]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSectionLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate('home', href);
  };

  const handleTreePlantationClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate('tree-plantation');
  };

  const renderLanguageToggle = () => {
    const options: { code: Language; label: string }[] = [
      { code: 'en', label: 'EN' },
      { code: 'bn', label: 'বাংলা' },
    ];

    return (
      <div
        role="group"
        aria-label={t.nav.languageGroupLabel}
        className="inline-flex items-center border border-[#E5E7E3] bg-[#FAFAF7] rounded p-0.5 shrink-0 text-xs"
      >
        {options.map((opt) => {
          const isActive = language === opt.code;
          return (
            <button
              key={opt.code}
              type="button"
              onClick={() => setLanguage(opt.code)}
              aria-pressed={isActive}
              className={`min-h-[30px] px-2.5 py-1 rounded-[3px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#244B3C] ${
                isActive
                  ? 'bg-[#202923] text-[#FAFAF7]'
                  : 'text-[#202923]/65 hover:text-[#202923]'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    );
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 border-b ${
        isScrolled || mobileOpen || activeRoute === 'tree-plantation'
          ? 'bg-[#FAFAF7]/97 backdrop-blur-sm border-[#E5E7E3]'
          : 'bg-[#FAFAF7]/85 border-[#E5E7E3]/70'
      }`}
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-6">
        <a
          href="/"
          onClick={(e) => handleSectionLinkClick(e, '#home')}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#244B3C] rounded-sm shrink-0"
          aria-label={t.meta.logoAriaLabel}
        >
          <ArpaLogo variant="dark" />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-6"
        >
          {t.nav.links.map((link) => {
            const isActive = activeRoute === 'home' && activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`/${link.href}`}
                onClick={(e) => handleSectionLinkClick(e, link.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative py-1.5 text-[13.5px] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#244B3C] ${
                  isActive
                    ? 'text-[#202923] font-semibold'
                    : 'text-[#202923]/68 font-medium hover:text-[#202923]'
                }`}
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[#244B3C] transition-transform duration-200 origin-left ${
                    isActive
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}

          <span
            aria-hidden="true"
            className="h-3.5 w-[1px] bg-[#E5E7E3] shrink-0"
          />

          <a
            href="/tree-plantation"
            onClick={handleTreePlantationClick}
            aria-current={activeRoute === 'tree-plantation' ? 'page' : undefined}
            className={`group relative py-1.5 text-[13.5px] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#244B3C] ${
              activeRoute === 'tree-plantation'
                ? 'text-[#244B3C] font-semibold'
                : 'text-[#244B3C] font-medium hover:text-[#202923]'
            }`}
          >
            <span>{t.nav.treePlantationLabel}</span>
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[#244B3C] transition-transform duration-200 origin-left ${
                activeRoute === 'tree-plantation'
                  ? 'scale-x-100'
                  : 'scale-x-0 group-hover:scale-x-100'
              }`}
            />
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          {renderLanguageToggle()}

          <button
            type="button"
            onClick={onOpenGetInvolved}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-[13.5px] font-medium text-[#FAFAF7] bg-[#244B3C] hover:bg-[#1B392D] rounded transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244B3C]"
          >
            {t.nav.cta}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded text-[#202923] hover:bg-[#E9EEE8] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244B3C]"
            aria-label={
              mobileOpen ? t.nav.closeMenuLabel : t.nav.openMenuLabel
            }
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="xl:hidden bg-[#FAFAF7] border-t border-[#E5E7E3] px-5 sm:px-8 pb-6 pt-3">
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col divide-y divide-[#E5E7E3]"
          >
            {t.nav.links.map((link) => {
              const isActive =
                activeRoute === 'home' && activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`/${link.href}`}
                  onClick={(e) => handleSectionLinkClick(e, link.href)}
                  className={`min-h-[44px] flex items-center justify-between py-2.5 text-[15px] transition-colors ${
                    isActive
                      ? 'text-[#244B3C] font-semibold'
                      : 'text-[#202923] font-medium'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="text-xs font-mono text-[#244B3C]">—</span>
                  )}
                </a>
              );
            })}

            <a
              href="/tree-plantation"
              onClick={handleTreePlantationClick}
              aria-current={
                activeRoute === 'tree-plantation' ? 'page' : undefined
              }
              className="min-h-[44px] flex items-center justify-between py-2.5 text-[15px] font-semibold text-[#244B3C] transition-colors"
            >
              <span>{t.nav.treePlantationLabel}</span>
            </a>

            <div className="pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenGetInvolved();
                }}
                className="w-full min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#FAFAF7] bg-[#244B3C] hover:bg-[#1B392D] rounded transition-colors"
              >
                {t.nav.cta}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
