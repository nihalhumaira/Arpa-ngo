import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export const ScrollToTopButton: React.FC = () => {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 460);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={t.meta.backToTop}
      title={t.meta.backToTop}
      className="fixed bottom-6 right-5 sm:right-7 z-30 w-10 h-10 rounded bg-[#202923] text-[#FAFAF7] hover:bg-[#244B3C] border border-[#E5E7E3]/25 flex items-center justify-center transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244B3C]"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
};
