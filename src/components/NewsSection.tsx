import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

interface NewsSectionProps {
  onSelectNews: (newsId: string) => void;
}

export const NewsSection: React.FC<NewsSectionProps> = ({ onSelectNews }) => {
  const { t } = useLanguage();
  const leadStory =
    t.news.items.find((n) => n.featured) || t.news.items[0];
  const secondaryStories = t.news.items.filter((n) => n.id !== leadStory.id);

  return (
    <section
      id="news"
      className="py-20 lg:py-28 bg-[#FAFAF7] border-t border-[#E5E7E3]"
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#244B3C] mb-3.5">
              {t.news.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#202923] leading-[1.2]">
              {t.news.heading}
            </h2>
          </div>
          <p className="text-sm text-[#202923]/68 max-w-md leading-relaxed">
            {t.news.subtitle}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Lead Editorial Dispatch (7 cols) */}
          <Reveal className="lg:col-span-7 flex flex-col">
            <h3 className="font-display text-xs font-medium uppercase tracking-[0.12em] text-[#82998A] mb-5">
              {t.news.latestNewsHeading}
            </h3>

            <article className="group flex-1 flex flex-col">
              <div className="aspect-[16/9] rounded-md overflow-hidden bg-[#F1F0EB] border border-[#E5E7E3] mb-6">
                <EditorialImage
                  src={leadStory.image}
                  alt={leadStory.imageAlt}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                  fallbackTitle={leadStory.title}
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs text-[#202923]/58 mb-3">
                <span className="font-medium text-[#244B3C]">
                  {leadStory.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{leadStory.date}</span>
              </div>

              <h4 className="font-display text-2xl sm:text-3xl font-medium text-[#202923] leading-[1.25] mb-3.5">
                {leadStory.title}
              </h4>

              <p className="text-[15px] text-[#202923]/74 leading-[1.78] mb-6 max-w-2xl">
                {leadStory.excerpt}
              </p>

              <div className="mt-auto">
                <button
                  type="button"
                  onClick={() => onSelectNews(leadStory.id)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#202923] hover:text-[#244B3C] border-b border-[#202923]/25 hover:border-[#244B3C] pb-0.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#244B3C]"
                >
                  <span>{t.news.readMore}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          </Reveal>

          {/* Upcoming Events Hairline List (5 cols) */}
          <div className="lg:col-span-5 flex flex-col lg:border-l lg:border-[#E5E7E3] lg:pl-10">
            <h3 className="font-display text-xs font-medium uppercase tracking-[0.12em] text-[#82998A] mb-5">
              {t.news.upcomingEventsHeading}
            </h3>

            <div className="divide-y divide-[#E5E7E3] border-t border-b border-[#E5E7E3]">
              {secondaryStories.map((article, idx) => (
                <Reveal key={article.id} delay={idx * 0.06}>
                  <article className="group py-7 first:pt-6 last:pb-6">
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                      <div className="sm:col-span-4 aspect-[4/3] rounded overflow-hidden bg-[#F1F0EB] border border-[#E5E7E3]">
                        <EditorialImage
                          src={article.image}
                          alt={article.imageAlt}
                          containerClassName="w-full h-full"
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                          fallbackTitle={article.title}
                        />
                      </div>

                      <div className="sm:col-span-8">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#202923]/58 mb-1.5">
                          <span className="font-medium text-[#244B3C]">
                            {article.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{article.date}</span>
                        </div>

                        <h4 className="font-display text-lg font-medium text-[#202923] leading-snug mb-2">
                          {article.title}
                        </h4>

                        <p className="text-sm text-[#202923]/70 leading-[1.68] mb-3.5">
                          {article.excerpt}
                        </p>

                        <button
                          type="button"
                          onClick={() => onSelectNews(article.id)}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#202923] hover:text-[#244B3C] border-b border-[#202923]/25 hover:border-[#244B3C] pb-0.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#244B3C]"
                        >
                          <span>{t.news.readMore}</span>
                          <ArrowRight
                            className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
