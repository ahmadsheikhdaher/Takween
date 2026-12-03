import type { TranslationContent } from '../data/translations';
import { ServiceIcon } from './Icons';

interface ServicesSectionProps {
  t: TranslationContent;
}

export function ServicesSection({ t }: ServicesSectionProps) {
  return (
    <section id="services" className="section">
      <div className="container">
        <span className="section-eyebrow">{t.services.eyebrow}</span>
        <h2 className="section-headline">{t.services.headline}</h2>
        <p className="section-subtitle">{t.services.subtitle}</p>

        <div className="services-grid">
          {t.services.items.map((service) => (
            <article key={service.id} className="service-card reveal-card">
              <div className="service-icon-wrap">
                <ServiceIcon icon={service.icon} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
