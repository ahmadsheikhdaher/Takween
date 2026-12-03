import brandMarkColor from '../assets/brand-mark-color.svg';
import brandMarkDark from '../assets/brand-mark-dark.svg';
import type { Language, TranslationContent } from '../data/translations';

export type Theme = 'light' | 'dark';

interface HeaderProps {
  lang: Language;
  theme: Theme;
  t: TranslationContent;
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

export function Header({ lang, theme, t, onToggleLang, onToggleTheme }: HeaderProps) {
  const brandMark = theme === 'dark' ? brandMarkDark : brandMarkColor;

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#about" className="brand-lockup">
          <img src={brandMark} alt={t.brandName} />
          <span className="brand-name">{t.brandName}</span>
        </a>

        <nav className="header-nav" aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}>
          <a href="#about">{t.nav.about}</a>
          <a href="#services">{t.nav.services}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>

        <div className="header-controls">
          <button
            type="button"
            className="icon-circle-btn"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark'
                ? lang === 'ar'
                  ? 'التبديل إلى النمط الفاتح'
                  : 'Switch to light mode'
                : lang === 'ar'
                  ? 'التبديل إلى النمط الداكن'
                  : 'Switch to dark mode'
            }
          >
            {theme === 'dark' ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            className="icon-circle-btn"
            onClick={onToggleLang}
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
          >
            <span>{lang === 'ar' ? 'EN' : 'AR'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
