import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { ParticipationActionTranslation } from '../i18n/translations';
import { PathwayId } from './GetInvolvedModal';
import { Reveal } from './Reveal';

interface GetInvolvedSectionProps {
  onOpenGetInvolved: (pathway?: PathwayId) => void;
}

export const GetInvolvedSection: React.FC<GetInvolvedSectionProps> = ({
  onOpenGetInvolved,
}) => {
  const { t } = useLanguage();

  const handleActionClick = (id: ParticipationActionTranslation['id']) => {
    if (id === 'volunteer') {
      onOpenGetInvolved('Volunteer');
      return;
    }
    if (id === 'partner') {
      onOpenGetInvolved('Partner');
      return;
    }
    if (id === 'support') {
      onOpenGetInvolved('Support');
      return;
    }
    onOpenGetInvolved('Story');
  };

  return (
    <section
      id="get-involved"
      className="py-20 lg:py-28 bg-[#E9EEE8]/60 border-t border-[#E5E7E3]"
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Editorial Summary */}
          <Reveal className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#244B3C] mb-3.5">
              {t.getInvolved.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#202923] leading-[1.2] mb-5">
              {t.getInvolved.heading}
            </h2>
            <p className="text-[15px] text-[#202923]/74 leading-[1.78]">
              {t.getInvolved.supportingText}
            </p>
          </Reveal>

          {/* Right Ruled Participation Pathways */}
          <div className="lg:col-span-8 divide-y divide-[#E5E7E3] border-t border-b border-[#E5E7E3]">
            {t.getInvolved.actions.map((action, idx) => (
              <Reveal key={action.id} delay={idx * 0.04}>
                <div className="py-6 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div className="max-w-lg">
                    <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                      <span className="font-mono text-xs text-[#82998A]">
                        0{idx + 1}
                      </span>
                      <h3 className="font-display text-xl font-medium text-[#202923]">
                        {action.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#202923]/72 leading-[1.7]">
                      {action.description}
                    </p>
                    <p className="text-[11px] text-[#202923]/52 mt-1.5">
                      {action.statusNote}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <button
                      type="button"
                      onClick={() => handleActionClick(action.id)}
                      className={`inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 text-sm font-medium rounded transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244B3C] ${
                        action.id === 'volunteer'
                          ? 'bg-[#244B3C] text-[#FAFAF7] hover:bg-[#1B392D]'
                          : 'bg-white text-[#202923] border border-[#E5E7E3] hover:border-[#244B3C] hover:text-[#244B3C]'
                      }`}
                    >
                      <span>{action.buttonLabel}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
