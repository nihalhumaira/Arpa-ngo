import React from 'react';
import { SITE_IMAGES } from '../data/arpaContent';
import { useLanguage } from '../i18n/LanguageContext';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

export const AboutSection: React.FC = () => {
  const { t } = useLanguage();
  const mission = t.about.pillars.find((p) => p.id === 'mission');
  const vision = t.about.pillars.find((p) => p.id === 'vision');
  const values = t.about.pillars.find((p) => p.id === 'values');

  return (
    <section
      id="about"
      className="py-20 lg:py-28 bg-white border-t border-[#E5E7E3]"
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
        {/* Top Editorial Two-Column Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start pb-16 lg:pb-20 border-b border-[#E5E7E3]">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#244B3C] mb-3.5">
              {t.about.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#202923] leading-[1.22] mb-6">
              {t.about.heading}
            </h2>
            <p className="text-base text-[#202923]/88 leading-[1.78] mb-5">
              {t.about.intro}
            </p>
            <p className="text-[15px] text-[#202923]/68 leading-[1.8]">
              {t.about.extended}
            </p>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-7">
            <figure>
              <div className="aspect-[16/10] rounded-md overflow-hidden bg-[#F1F0EB] border border-[#E5E7E3]">
                <EditorialImage
                  src={SITE_IMAGES.about}
                  alt={t.about.imageAlt}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover object-center"
                  fallbackTitle={t.about.heading}
                />
              </div>
              <figcaption className="mt-3 text-xs text-[#202923]/58">
                {t.about.imageCaption}
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Mission, Vision & Values Hairline Grid */}
        <div className="pt-14 lg:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {mission && (
            <Reveal className="lg:col-span-4 lg:pr-6 lg:border-r lg:border-[#E5E7E3]">
              <p className="font-mono text-xs text-[#82998A] mb-3">
                {mission.indexLabel}
              </p>
              <h3 className="font-display text-2xl font-medium text-[#202923] mb-3.5">
                {mission.title}
              </h3>
              <p className="text-[15px] text-[#202923]/75 leading-[1.75] mb-5">
                {mission.summary}
              </p>
              <ul className="space-y-2.5 text-sm text-[#202923]/72 border-t border-[#E5E7E3] pt-4">
                {mission.points.map((point) => (
                  <li key={point} className="leading-relaxed">
                    — {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {vision && (
            <Reveal
              delay={0.05}
              className="lg:col-span-4 lg:px-3 lg:border-r lg:border-[#E5E7E3] pt-8 lg:pt-0 border-t lg:border-t-0 border-[#E5E7E3]"
            >
              <p className="font-mono text-xs text-[#82998A] mb-3">
                {vision.indexLabel}
              </p>
              <h3 className="font-display text-2xl font-medium text-[#202923] mb-3.5">
                {vision.title}
              </h3>
              <p className="text-[15px] text-[#202923]/75 leading-[1.75] mb-5">
                {vision.summary}
              </p>
              <ul className="space-y-2.5 text-sm text-[#202923]/72 border-t border-[#E5E7E3] pt-4">
                {vision.points.map((point) => (
                  <li key={point} className="leading-relaxed">
                    — {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {values && (
            <Reveal
              delay={0.1}
              className="lg:col-span-4 lg:pl-3 pt-8 lg:pt-0 border-t lg:border-t-0 border-[#E5E7E3]"
            >
              <p className="font-mono text-xs text-[#82998A] mb-3">
                {values.indexLabel}
              </p>
              <h3 className="font-display text-2xl font-medium text-[#202923] mb-3.5">
                {values.title}
              </h3>
              <p className="text-[15px] text-[#202923]/72 leading-[1.75] mb-5">
                {values.summary}
              </p>
              <dl className="divide-y divide-[#E5E7E3] border-t border-b border-[#E5E7E3]">
                {values.points.map((point, i) => (
                  <div
                    key={point}
                    className="py-3 flex items-baseline justify-between gap-4"
                  >
                    <dt className="text-sm font-medium text-[#202923]">
                      {point}
                    </dt>
                    <dd className="font-mono text-xs text-[#82998A] shrink-0">
                      0{i + 1}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
};
