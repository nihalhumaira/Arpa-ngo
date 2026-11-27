import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SITE_IMAGES } from '../data/arpaContent';
import { useLanguage } from '../i18n/LanguageContext';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  onExploreTreePlantation: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreTreePlantation,
}) => {
  const { language, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="bg-[#FAFAF7] pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Editorial Column */}
          <motion.div
            key={language}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#244B3C] mb-5">
              {t.hero.tagline}
            </p>

            <h1
              className={`font-display font-medium text-[#202923] max-w-lg mb-6 ${
                language === 'bn'
                  ? 'text-[clamp(2.1rem,3.6vw,3.15rem)] leading-[1.28]'
                  : 'text-[clamp(2.35rem,3.8vw,3.45rem)] leading-[1.12]'
              }`}
            >
              {t.hero.headline}
            </h1>

            <p className="text-[15.5px] sm:text-base text-[#202923]/75 leading-[1.78] max-w-md mb-9">
              {t.hero.supportingText}
            </p>

            {/* One Primary CTA + One Secondary Text Link */}
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#programs"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-medium text-[#FAFAF7] bg-[#244B3C] hover:bg-[#1B392D] rounded transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244B3C]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onExploreTreePlantation}
                className="inline-flex items-center gap-2 py-2 text-sm font-medium text-[#202923] hover:text-[#244B3C] border-b border-[#202923]/30 hover:border-[#244B3C] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#244B3C]"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-12 pt-5 border-t border-[#E5E7E3] text-xs text-[#202923]/55 leading-relaxed max-w-md">
              {t.hero.disclaimerNote}
            </p>
          </motion.div>

          {/* Right Documentary Photograph */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <figure>
              <div className="aspect-[4/3] rounded-md overflow-hidden bg-[#F1F0EB] border border-[#E5E7E3]">
                <EditorialImage
                  src={SITE_IMAGES.hero}
                  alt={t.hero.imageAlt}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover object-center"
                  fallbackTitle={t.hero.headline}
                />
              </div>
              <figcaption className="pt-3 flex items-center justify-between gap-4 text-xs text-[#202923]/60">
                <span>{t.hero.imageCaption}</span>
                <span className="font-mono text-[11px] text-[#82998A] shrink-0">
                  ARPA
                </span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
