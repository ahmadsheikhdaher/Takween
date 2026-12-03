import { contactLinks } from '../data/links';
import type { Language, TranslationContent } from '../data/translations';
import { PlatformIcon } from './Icons';

interface ContactSectionProps {
  lang: Language;
  t: TranslationContent;
}

export function ContactSection({ lang, t }: ContactSectionProps) {
  return (
    <section id="contact" className="section">
      <div className="container">
        <span className="section-eyebrow">{t.contact.eyebrow}</span>
        <h2 className="section-headline">{t.contact.headline}</h2>
        <p className="section-subtitle">{t.contact.subtitle}</p>

        <div className="contact-grid">
          {contactLinks.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <span className="contact-brand-icon">
                <PlatformIcon platform={item.platform} />
              </span>
              <span className="contact-label">{item.label[lang]}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
