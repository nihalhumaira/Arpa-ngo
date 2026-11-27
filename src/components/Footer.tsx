import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { ArpaLogo } from './ArpaLogo';
import { AppRoute } from './Navbar';

interface FooterProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#202923] text-[#FAFAF7]">
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home', '#home');
              }}
              aria-label={t.meta.logoAriaLabel}
              className="inline-block"
            >
              <ArpaLogo variant="light" />
            </a>
            <p className="text-sm text-[#FAFAF7]/72 leading-[1.78] max-w-sm">
              {t.footer.intro}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-medium uppercase tracking-[0.12em] text-[#82998A] mb-4">
              {t.footer.quickLinksHeading}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAFAF7]/78">
              {t.nav.links.map((link) => (
                <li key={link.id}>
                  <a
                    href={`/${link.href}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('home', link.href);
                    }}
                    className="hover:text-[#FAFAF7] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/tree-plantation"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('tree-plantation');
                  }}
                  className="text-[#E9EEE8] font-medium hover:text-white transition-colors"
                >
                  {t.nav.treePlantationLabel}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-medium uppercase tracking-[0.12em] text-[#82998A] mb-4">
              {t.footer.programsHeading}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAFAF7]/78">
              {t.programs.items.map((program) => (
                <li key={program.id}>
                  <a
                    href="/#programs"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('home', '#programs');
                    }}
                    className="hover:text-[#FAFAF7] transition-colors"
                  >
                    {program.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-medium uppercase tracking-[0.12em] text-[#82998A] mb-4">
              {t.footer.contactHeading}
            </h3>
            <div className="space-y-2.5 text-sm text-[#FAFAF7]/75 leading-relaxed">
              <p>{t.contact.addressLines[0]}</p>
              <p>
                {t.contact.addressLines[1]}, {t.contact.addressLines[2]}
              </p>
              <p className="pt-1">
                <a
                  href={`mailto:${t.contact.email}`}
                  className="hover:text-[#FAFAF7] underline underline-offset-4 decoration-white/25"
                >
                  {t.contact.email}
                </a>
              </p>
              <p className="font-mono text-xs tabular-nums text-[#FAFAF7]/62">
                {t.contact.phone}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-7 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#FAFAF7]/58">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.designNote}</p>
        </div>
      </div>
    </footer>
  );
};
