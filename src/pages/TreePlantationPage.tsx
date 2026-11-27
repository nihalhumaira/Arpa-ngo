import React from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { TREE_PLANTATION_URL } from '../data/arpaContent';
import { useLanguage } from '../i18n/LanguageContext';

interface TreePlantationPageProps {
  onBackHome: () => void;
}

export const TreePlantationPage: React.FC<TreePlantationPageProps> = ({
  onBackHome,
}) => {
  const { language, t } = useLanguage();
  const page = t.treePlantationPage;

  return (
    <div className="bg-[#FAFAF7] min-h-screen">
      {/* Editorial Top Bar */}
      <section className="pt-24 sm:pt-28 pb-8 border-b border-[#E5E7E3] bg-[#FAFAF7]">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#202923]/70 hover:text-[#244B3C] transition-colors mb-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#244B3C]"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{page.backHome}</span>
              </button>

              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#244B3C] mb-2.5">
                {page.kicker}
              </p>
              <h1
                className={`font-display font-medium text-[#202923] mb-3 ${
                  language === 'bn'
                    ? 'text-3xl sm:text-4xl leading-[1.28]'
                    : 'text-3xl sm:text-4xl leading-[1.15]'
                }`}
              >
                {page.heading}
              </h1>
              <p className="text-[15px] sm:text-base text-[#202923]/75 leading-[1.78]">
                {page.description}
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={TREE_PLANTATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-medium text-[#FAFAF7] bg-[#244B3C] hover:bg-[#1B392D] rounded transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244B3C]"
              >
                <span>{page.openExternalLabel}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Existing Tree Plantation Platform */}
      <section className="py-8 sm:py-10 bg-[#E9EEE8]/45">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
          <div className="rounded-md border border-[#E5E7E3] bg-white overflow-hidden">
            <div className="px-4 sm:px-6 py-3 bg-[#F1F0EB] border-b border-[#E5E7E3] flex flex-wrap items-center justify-between gap-3 text-xs text-[#202923]/75">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-medium text-[#202923] shrink-0">
                  {page.sourceLabel}:
                </span>
                <span className="font-mono text-[#244B3C] truncate">
                  {TREE_PLANTATION_URL}
                </span>
              </div>

              <a
                href={TREE_PLANTATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#244B3C] hover:text-[#202923] transition-colors shrink-0"
              >
                <span>{page.openExternalLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <iframe
              src={TREE_PLANTATION_URL}
              title={page.iframeTitle}
              className="w-full h-[74vh] min-h-[620px] border-0 bg-white block"
              loading="eager"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>

          <p className="mt-4 text-xs text-[#202923]/62 flex flex-wrap items-center justify-between gap-3">
            <span>{page.fallbackNote}</span>
            <a
              href={TREE_PLANTATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#244B3C] hover:underline underline-offset-4 shrink-0"
            >
              <span>{TREE_PLANTATION_URL}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </p>
        </div>
      </section>
    </div>
  );
};
