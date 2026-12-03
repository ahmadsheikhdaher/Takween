import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Header, type Theme } from './components/Header';
import { ServicesSection } from './components/ServicesSection';
import { translations, type Language } from './data/translations';

const LANG_STORAGE_KEY = 'takween_lang';
const THEME_STORAGE_KEY = 'takween_theme';

function getInitialLanguage(): Language {
  const saved = localStorage.getItem(LANG_STORAGE_KEY);
  return saved === 'en' || saved === 'ar' ? saved : 'ar';
}

function getInitialTheme(): Theme {
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === 'light' || saved === 'dark') {
    return saved;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <>
      <Header
        lang={lang}
        theme={theme}
        t={t}
        onToggleLang={toggleLanguage}
        onToggleTheme={toggleTheme}
      />
      <main>
        <AboutSection t={t} />
        <ServicesSection t={t} />
        <ContactSection lang={lang} t={t} />
      </main>
      <footer className="site-footer">
        <div className="container">
          <p>{t.footer.rights}</p>
        </div>
      </footer>
    </>
  );
}

export default App;
