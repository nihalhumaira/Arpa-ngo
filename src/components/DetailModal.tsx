import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { EditorialImage } from './EditorialImage';

export type ModalSelection =
  | { type: 'program'; id: string }
  | { type: 'activity'; id: string }
  | { type: 'news'; id: string };

interface DetailModalProps {
  selection: ModalSelection | null;
  onClose: () => void;
  onOpenGetInvolved: () => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({
  selection,
  onClose,
  onOpenGetInvolved,
}) => {
  const { t } = useLanguage();

  useEffect(() => {
    if (!selection) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selection, onClose]);

  if (!selection) return null;

  let title = '';
  let image = '';
  let imageAlt = '';
  let kicker = '';
  let paragraphs: string[] = [];
  let bulletPoints: string[] = [];

  if (selection.type === 'program') {
    const item = t.programs.items.find((p) => p.id === selection.id);
    if (!item) return null;
    title = item.title;
    image = item.image;
    imageAlt = item.imageAlt;
    kicker = `${item.indexLabel} · ${t.programs.briefSuffix}`;
    paragraphs = [item.fullDescription];
    bulletPoints = item.sampleFocusAreas;
  } else if (selection.type === 'activity') {
    const item = t.activities.items.find((a) => a.id === selection.id);
    if (!item) return null;
    title = item.title;
    image = item.image;
    imageAlt = item.imageAlt;
    kicker = `${item.category} · ${item.dateLabel}`;
    paragraphs = item.body;
  } else {
    const item = t.news.items.find((n) => n.id === selection.id);
    if (!item) return null;
    title = item.title;
    image = item.image;
    imageAlt = item.imageAlt;
    kicker = `${item.category} · ${item.date}`;
    paragraphs = item.body;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 bg-[#202923]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#FAFAF7] rounded-md overflow-hidden border border-[#E5E7E3] my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E5E7E3] bg-white">
          <p className="text-xs font-medium text-[#244B3C] truncate">
            {kicker}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modals.closeAria}
            className="w-9 h-9 rounded inline-flex items-center justify-center text-[#202923] hover:bg-[#E9EEE8] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          <div className="aspect-[16/9] rounded overflow-hidden bg-[#F1F0EB] border border-[#E5E7E3]">
            <EditorialImage
              src={image}
              alt={imageAlt}
              containerClassName="w-full h-full"
              className="w-full h-full object-cover"
              fallbackTitle={title}
            />
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#202923] leading-snug">
            {title}
          </h2>

          <div className="space-y-4 text-[15px] text-[#202923]/78 leading-[1.78]">
            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {bulletPoints.length > 0 && (
            <div className="rounded bg-[#F1F0EB]/75 p-5 border border-[#E5E7E3]">
              <p className="text-xs font-medium uppercase tracking-wider text-[#82998A] mb-3">
                {t.programs.focusAreasHeading}
              </p>
              <ul className="space-y-2 text-sm text-[#202923]/82">
                {bulletPoints.map((point) => (
                  <li key={point}>— {point}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-[#E5E7E3] bg-white flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-4 py-2 text-sm font-medium text-[#202923]/75 hover:text-[#202923] transition-colors"
          >
            {t.modals.close}
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenGetInvolved();
            }}
            className="min-h-[40px] px-5 py-2 text-sm font-medium text-[#FAFAF7] bg-[#244B3C] hover:bg-[#1B392D] rounded transition-colors"
          >
            {t.modals.getInvolvedAction}
          </button>
        </div>
      </div>
    </div>
  );
};
