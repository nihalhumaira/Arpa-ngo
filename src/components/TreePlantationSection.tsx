import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SITE_IMAGES, TREE_PLANTATION_URL } from '../data/arpaContent';
import { useLanguage } from '../i18n/LanguageContext';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

interface TreePlantationSectionProps {
  onOpenPlatformPage: () => void;
}

export const TreePlantationSection: React.FC<TreePlantationSectionProps> = ({
  onOpenPlatformPage,
}) => {
  const { language, t } = useLanguage();
  const tp = t.treePlantation;

  return (
    <section
      id="tree-plantation"
      className="py-20 lg:py-28 bg-[#E9EEE8]/55 border-t border-[#E5E7E3]"
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#244B3C] mb-3.5">
              {tp.kicker}
            </p>
            <h2
              className={`font-display font-medium text-[#202923] mb-6 ${
                language === 'bn'
                  ? 'text-3xl sm:text-4xl leading-[1.3]'
                  : 'text-3xl sm:text-4xl leading-[1.18]'
              }`}
            >
              {tp.heading}
            </h2>
            <p className="text-base text-[#202923]/84 leading-[1.8] max-w-xl mb-8">
              {tp.description}
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href={TREE_PLANTATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-medium text-[#FAFAF7] bg-[#244B3C] hover:bg-[#1B392D] rounded transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244B3C]"
              >
                <span>{tp.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenPlatformPage}
                className="inline-flex items-center gap-2 py-2 text-sm font-medium text-[#202923] hover:text-[#244B3C] border-b border-[#202923]/30 hover:border-[#244B3C] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#244B3C]"
              >
                <span>{tp.pageLinkLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-10 pt-5 border-t border-[#E5E7E3] text-xs text-[#202923]/58">
              {tp.secondaryNote}
            </p>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-6">
            <figure>
              <div className="aspect-[4/3] rounded-md overflow-hidden bg-[#F1F0EB] border border-[#E5E7E3]">
                <EditorialImage
                  src={SITE_IMAGES.treePlantation}
                  alt={tp.imageAlt}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover object-center"
                  fallbackTitle={tp.heading}
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-4 text-xs text-[#202923]/58">
                <span>{tp.imageCaption}</span>
                <span className="font-mono text-[11px] text-[#82998A] shrink-0">
                  ARPA
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
