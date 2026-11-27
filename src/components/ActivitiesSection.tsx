import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

interface ActivitiesSectionProps {
  onSelectActivity: (activityId: string) => void;
}

export const ActivitiesSection: React.FC<ActivitiesSectionProps> = ({
  onSelectActivity,
}) => {
  const { t } = useLanguage();
  const featured =
    t.activities.items.find((a) => a.featured) || t.activities.items[0];
  const secondary = t.activities.items.filter((a) => a.id !== featured.id);

  return (
    <section
      id="activities"
      className="py-20 lg:py-28 bg-[#FAFAF7] border-t border-[#E5E7E3]"
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#244B3C] mb-3.5">
              {t.activities.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#202923] leading-[1.2]">
              {t.activities.featuredSubheading}
            </h2>
          </div>
          <p className="text-sm text-[#202923]/68 max-w-md leading-relaxed">
            {t.activities.subtitle}
          </p>
        </Reveal>

        {/* Featured Magazine Project Showcase */}
        <Reveal className="mb-14 lg:mb-16 pb-14 lg:pb-16 border-b border-[#E5E7E3]">
          <article className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 aspect-[16/9] rounded-md overflow-hidden bg-[#F1F0EB] border border-[#E5E7E3]">
              <EditorialImage
                src={featured.image}
                alt={featured.imageAlt}
                containerClassName="w-full h-full"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                fallbackTitle={featured.title}
              />
            </div>

            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#202923]/58 mb-3">
                <span className="font-medium text-[#244B3C]">
                  {featured.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{featured.dateLabel}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#202923] leading-[1.25] mb-4">
                {featured.title}
              </h3>

              <p className="text-[15px] text-[#202923]/74 leading-[1.78] mb-6">
                {featured.summary}
              </p>

              <button
                type="button"
                onClick={() => onSelectActivity(featured.id)}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#202923] hover:text-[#244B3C] border-b border-[#202923]/30 hover:border-[#244B3C] pb-0.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#244B3C]"
              >
                <span>{t.activities.viewDetails}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </article>
        </Reveal>

        {/* Asymmetric Supporting Field Reports */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {secondary.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 0.06}
              className={idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5'}
            >
              <article className="group">
                <div
                  className={`${
                    idx === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'
                  } rounded-md overflow-hidden bg-[#F1F0EB] border border-[#E5E7E3] mb-5`}
                >
                  <EditorialImage
                    src={item.image}
                    alt={item.imageAlt}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                    fallbackTitle={item.title}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs text-[#202923]/58 mb-2">
                  <span className="font-medium text-[#244B3C]">
                    {item.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{item.dateLabel}</span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-medium text-[#202923] leading-snug mb-2.5">
                  {item.title}
                </h3>

                <p className="text-sm sm:text-[15px] text-[#202923]/72 leading-[1.72] mb-4 max-w-xl">
                  {item.summary}
                </p>

                <button
                  type="button"
                  onClick={() => onSelectActivity(item.id)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#202923] hover:text-[#244B3C] border-b border-[#202923]/25 hover:border-[#244B3C] pb-0.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#244B3C]"
                >
                  <span>{t.activities.viewDetails}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
