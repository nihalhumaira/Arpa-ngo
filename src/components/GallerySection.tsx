import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { GalleryCategoryKey } from '../i18n/translations';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

export const GallerySection: React.FC = () => {
  const { t, formatCounterIndex } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<GalleryCategoryKey>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeFilter === 'All'
      ? t.gallery.items
      : t.gallery.items.filter((item) => item.categoryKey === activeFilter);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [filteredItems.length, lightboxIndex]);

  const handleFilterChange = (category: GalleryCategoryKey) => {
    setActiveFilter(category);
    setLightboxIndex(null);
  };

  // Deliberate editorial span proportions for clean Swiss photo grid
  const getGridPlacement = (index: number, total: number) => {
    if (total >= 6 && index === 6) {
      return { span: 'md:col-span-2 lg:col-span-8', aspect: 'aspect-[16/9]' };
    }
    if (index === 0) {
      return { span: 'md:col-span-1 lg:col-span-4', aspect: 'aspect-[4/3]' };
    }
    return { span: 'md:col-span-1 lg:col-span-4', aspect: 'aspect-[4/3]' };
  };

  return (
    <section
      id="gallery"
      className="py-20 lg:py-28 bg-white border-t border-[#E5E7E3]"
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#244B3C] mb-3.5">
              {t.gallery.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#202923] leading-[1.2] mb-2.5">
              {t.gallery.heading}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#202923]/68 leading-relaxed max-w-xl">
              {t.gallery.subheading}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.gallery.filterGroupLabel}
            className="flex flex-wrap items-center gap-1 p-1 bg-[#FAFAF7] border border-[#E5E7E3] rounded self-start lg:self-auto"
          >
            {t.gallery.filters.map((filter) => {
              const isActive = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(filter.key)}
                  className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-[3px] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244B3C] ${
                    isActive
                      ? 'bg-[#202923] text-[#FAFAF7]'
                      : 'text-[#202923]/68 hover:text-[#202923]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Curated Clean Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-7">
          {filteredItems.map((item, idx) => {
            const layout = getGridPlacement(idx, filteredItems.length);
            return (
              <div key={item.id} className={layout.span}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#244B3C] rounded-md"
                  aria-label={`${t.gallery.clickToExpand}: ${item.title}`}
                >
                  <div
                    className={`relative ${layout.aspect} rounded-md overflow-hidden bg-[#F1F0EB] border border-[#E5E7E3]`}
                  >
                    <EditorialImage
                      src={item.image}
                      alt={item.caption}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      fallbackTitle={item.title}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#202923]/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between p-4"
                    >
                      <span className="text-xs font-medium text-[#FAFAF7]">
                        {t.gallery.clickToExpand}
                      </span>
                      <span className="w-8 h-8 rounded bg-[#FAFAF7]/95 text-[#202923] flex items-center justify-center">
                        <Expand className="w-4 h-4" />
                      </span>
                    </div>
                  </div>

                  <div className="pt-2.5 flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-sm font-medium text-[#202923]">
                      {item.title}
                    </h3>
                    <span className="text-xs text-[#82998A] shrink-0">
                      {item.categoryLabel}
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Lightbox */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 bg-[#202923]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#FAFAF7] rounded-md overflow-hidden border border-[#E5E7E3]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E5E7E3]">
              <div className="flex items-center gap-2 text-xs text-[#202923]/65">
                <span className="font-medium text-[#244B3C]">
                  {activeLightboxItem.categoryLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {formatCounterIndex(lightboxIndex + 1)} /{' '}
                  {formatCounterIndex(filteredItems.length)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={t.gallery.closeLightbox}
                className="w-9 h-9 rounded inline-flex items-center justify-center text-[#202923] hover:bg-[#E9EEE8] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#F1F0EB] flex items-center justify-center max-h-[68vh] overflow-hidden">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.caption}
                referrerPolicy="no-referrer"
                className="w-full max-h-[68vh] object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    aria-label={t.gallery.prevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded bg-[#FAFAF7]/95 text-[#202923] hover:bg-white border border-[#E5E7E3] flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    aria-label={t.gallery.nextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded bg-[#FAFAF7]/95 text-[#202923] hover:bg-white border border-[#E5E7E3] flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-6 py-4 bg-[#FAFAF7] border-t border-[#E5E7E3]">
              <h3 className="font-display text-base font-medium text-[#202923] mb-1">
                {activeLightboxItem.title}
              </h3>
              <p className="text-sm text-[#202923]/68">
                {activeLightboxItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
