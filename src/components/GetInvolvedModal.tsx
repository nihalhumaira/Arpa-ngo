import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export type PathwayId = 'Volunteer' | 'Partner' | 'Support' | 'Story';

interface GetInvolvedModalProps {
  isOpen: boolean;
  initialPathway?: PathwayId;
  onClose: () => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const GetInvolvedModal: React.FC<GetInvolvedModalProps> = ({
  isOpen,
  initialPathway = 'Volunteer',
  onClose,
}) => {
  const { language, t } = useLanguage();
  const modalT = t.modals.getInvolvedModal;

  const [pathway, setPathway] = useState<PathwayId>(initialPathway);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setPathway(initialPathway);
      setSubmitted(false);
      setError('');
    }
  }, [initialPathway, isOpen]);

  useEffect(() => {
    setError('');
  }, [language]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleResetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError(modalT.errorName);
      return;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError(modalT.errorEmail);
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const selectedPathway =
    modalT.pathways.find((p) => p.id === pathway) || modalT.pathways[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={modalT.title}
      className="fixed inset-0 z-50 bg-[#202923]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={handleResetAndClose}
    >
      <div
        className="w-full max-w-lg bg-[#FAFAF7] rounded-md overflow-hidden border border-[#E5E7E3] my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E7E3] bg-white">
          <h2 className="font-display text-lg font-medium text-[#202923]">
            {modalT.title}
          </h2>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label={t.modals.closeAria}
            className="w-9 h-9 rounded inline-flex items-center justify-center text-[#202923] hover:bg-[#E9EEE8] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-7">
          {submitted ? (
            <div role="status" className="space-y-5 py-2">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-6 h-6 text-[#244B3C] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-lg font-medium text-[#202923] mb-1">
                    {modalT.successHeading}
                  </h3>
                  <p className="text-sm text-[#202923]/75 leading-relaxed">
                    {modalT.successBody(name, selectedPathway.label)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setNote('');
                  onClose();
                }}
                className="w-full min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#FAFAF7] bg-[#244B3C] hover:bg-[#1B392D] rounded transition-colors"
              >
                {modalT.doneButton}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div
                role="tablist"
                aria-label={modalT.pathwayLabel}
                className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 bg-[#F1F0EB] border border-[#E5E7E3] rounded"
              >
                {modalT.pathways.map((item) => {
                  const active = pathway === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setPathway(item.id)}
                      className={`min-h-[38px] px-2 py-1.5 text-xs font-medium rounded-[3px] transition-colors whitespace-nowrap truncate ${
                        active
                          ? 'bg-[#202923] text-[#FAFAF7]'
                          : 'text-[#202923]/68 hover:text-[#202923]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <p className="text-sm text-[#202923]/75 leading-relaxed bg-[#E9EEE8]/65 p-3.5 rounded border border-[#E5E7E3]">
                {selectedPathway.description}
              </p>

              <div>
                <label
                  htmlFor="involved-name"
                  className="block text-sm font-medium text-[#202923] mb-1.5"
                >
                  {modalT.nameLabel}
                </label>
                <input
                  id="involved-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={modalT.namePlaceholder}
                  className="w-full min-h-[44px] px-3.5 py-2 text-sm rounded border border-[#E5E7E3] bg-white focus:border-[#244B3C] focus:outline-none focus:ring-2 focus:ring-[#244B3C]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="involved-email"
                  className="block text-sm font-medium text-[#202923] mb-1.5"
                >
                  {modalT.emailLabel}
                </label>
                <input
                  id="involved-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={modalT.emailPlaceholder}
                  className="w-full min-h-[44px] px-3.5 py-2 text-sm rounded border border-[#E5E7E3] bg-white focus:border-[#244B3C] focus:outline-none focus:ring-2 focus:ring-[#244B3C]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="involved-note"
                  className="block text-sm font-medium text-[#202923] mb-1.5"
                >
                  {modalT.noteLabel}
                </label>
                <textarea
                  id="involved-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={modalT.notePlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm rounded border border-[#E5E7E3] bg-white focus:border-[#244B3C] focus:outline-none focus:ring-2 focus:ring-[#244B3C]/20 resize-none"
                />
              </div>

              {error && (
                <p className="flex items-center gap-1.5 text-xs text-[#A34828]">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </p>
              )}

              <div className="pt-1 flex items-center justify-between gap-3">
                <span className="text-xs text-[#202923]/55">
                  {modalT.demoTag}
                </span>
                <button
                  type="submit"
                  className="min-h-[42px] px-6 py-2 text-sm font-medium text-[#FAFAF7] bg-[#244B3C] hover:bg-[#1B392D] rounded transition-colors whitespace-nowrap shrink-0"
                >
                  {modalT.submitButton}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
