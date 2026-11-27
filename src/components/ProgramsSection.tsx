import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

interface ProgramsSectionProps {
  onSelectProgram: (programId: string) => void;
}

export const ProgramsSection: React.FC<ProgramsSectionProps> = ({
  onSelectProgram,
}) => {
  const { t } = useLanguage();
  const featuredProgram =
    t.programs.items.find((p) => p.featured) || t.programs.items[0];
  const supportingPrograms = t.programs.items.filter(
    (p) => p.id !== featuredProgram.id
  );

  // Varied editorial grid spans and aspect ratios instead of cloned 3-column cards
  const layoutVariants = [
    { colSpan: 'lg:col-span-5', aspect: 'aspect-[4/3]' },
    { colSpan: 'lg:col-span-4', aspect: 'aspect-[4/3]' },
    { colSpan: 'lg:col-span-3', aspect: 'aspect-[3/4]' },
  ];

  return (
    <section
      id="programs"
      className="py-20 lg:py-28 bg-[#FAFAF7] border-t border-[#E5E7E3]"
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#244B3C] mb-3.5">
              {t.programs.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#202923] leading-[1.2]">
              {t.programs.heading}
            </h2>
          </div>
          <p className="text-sm text-[#202923]/68 max-w-md leading-relaxed">
            {t.programs.subtitle}
          </p>
        </Reveal>

        {/* Lead Program Feature */}
        <Reveal className="mb-14 lg:mb-16 pb-14 lg:pb-16 border-b border-[#E5E7E3]">
          <article className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 aspect-[16/9] rounded-md overflow-hidden bg-[#F1F0EB] border border-[#E5E7E3]">
              <EditorialImage
                src={featuredProgram.image}
                alt={featuredProgram.imageAlt}
                containerClassName="w-full h-full"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                fallbackTitle={featuredProgram.title}
              />
            </div>

            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#244B3C] mb-3">
                {featuredProgram.indexLabel}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#202923] mb-4">
                {featuredProgram.title}
              </h3>
              <p className="text-[15.5px] text-[#202923]/75 leading-[1.78] mb-6">
                {featuredProgram.shortDescription}
              </p>
              <button
                type="button"
                onClick={() => onSelectProgram(featuredProgram.id)}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#202923] hover:text-[#244B3C] border-b border-[#202923]/30 hover:border-[#244B3C] pb-0.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#244B3C]"
              >
                <span>{t.programs.exploreMore}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        </Reveal>

        {/* Varied-Proportion Image-Led Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {supportingPrograms.map((program, idx) => {
            const variant = layoutVariants[idx % layoutVariants.length];
            return (
              <Reveal
                key={program.id}
                delay={idx * 0.05}
                className={variant.colSpan}
              >
                <article className="group flex flex-col">
                  <div
                    className={`${variant.aspect} rounded-md overflow-hidden bg-[#F1F0EB] border border-[#E5E7E3] mb-4`}
                  >
                    <EditorialImage
                      src={program.image}
                      alt={program.imageAlt}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      fallbackTitle={program.title}
                    />
                  </div>

                  <p className="text-xs font-medium text-[#82998A] mb-1.5">
                    {program.indexLabel}
                  </p>
                  <h3 className="font-display text-xl font-medium text-[#202923] mb-2">
                    {program.title}
                  </h3>
                  <p className="text-sm text-[#202923]/72 leading-[1.7] mb-4">
                    {program.shortDescription}
                  </p>

                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectProgram(program.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#202923] hover:text-[#244B3C] border-b border-[#202923]/25 hover:border-[#244B3C] pb-0.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#244B3C]"
                    >
                      <span>{t.programs.exploreMore}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
