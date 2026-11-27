import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { SITE_IMAGES } from '../data/arpaContent';
import { useLanguage } from '../i18n/LanguageContext';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

interface CounterValueProps {
  target: number;
  suffix: string;
}

const CounterValue: React.FC<CounterValueProps> = ({ target, suffix }) => {
  const { formatNumber } = useLanguage();
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(target);
      setHasAnimated(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 850;
          const start = performance.now();

          const tick = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };

          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasAnimated, prefersReducedMotion, target]);

  return (
    <span ref={ref} className="font-display tabular-nums">
      {formatNumber(displayValue)}
      {suffix}
    </span>
  );
};

export const ImpactSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="impact"
      className="py-20 lg:py-28 bg-[#F1F0EB]/75 border-t border-[#E5E7E3]"
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: Understated Editorial Typography & Hairline Figures */}
          <Reveal className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#244B3C] mb-3.5">
              {t.impact.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-medium text-[#202923] leading-[1.18] mb-6">
              {t.impact.heading}
            </h2>
            <p className="text-base sm:text-lg text-[#202923]/82 leading-[1.72] max-w-xl mb-4">
              {t.impact.statement}
            </p>
            <p className="text-xs sm:text-sm text-[#202923]/58 max-w-lg mb-10">
              {t.impact.subtitle}
            </p>

            {/* Hairline Figures Grid */}
            <div className="grid grid-cols-2 gap-x-10 gap-y-8 pt-8 border-t border-[#E5E7E3]">
              {t.impact.stats.map((stat) => (
                <div key={stat.id} className="pb-2">
                  <p className="text-3xl sm:text-4xl font-medium text-[#202923] mb-1.5">
                    <CounterValue target={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-sm font-medium text-[#202923]">
                    {stat.label}
                  </p>
                  <p className="text-xs text-[#202923]/55 mt-0.5">
                    {stat.note}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right: Documentary Portrait */}
          <Reveal delay={0.06} className="lg:col-span-5">
            <figure className="max-w-md mx-auto lg:ml-auto">
              <div className="aspect-[3/4] rounded-md overflow-hidden bg-[#E9EEE8] border border-[#E5E7E3]">
                <EditorialImage
                  src={SITE_IMAGES.impactPortrait}
                  alt={t.impact.portraitAlt}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover object-top"
                  fallbackTitle={t.impact.heading}
                />
              </div>
              <figcaption className="mt-3 text-xs text-[#202923]/58">
                {t.impact.portraitCaption}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
