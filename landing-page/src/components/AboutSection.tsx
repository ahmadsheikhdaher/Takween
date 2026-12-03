import type { CSSProperties } from 'react';
import type { TranslationContent } from '../data/translations';

interface AboutSectionProps {
  t: TranslationContent;
}

export function AboutSection({ t }: AboutSectionProps) {
  const words = t.about.headline.split(' ');

  return (
    <section id="about" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="hero-tagline">{t.tagline}</p>
          <h1 className="section-headline" key={t.about.headline}>
            {words.map((word, index) => (
              <span
                key={`${word}-${index}`}
                className="hero-word"
                style={{ '--word-step': index } as CSSProperties}
              >
                {word}
              </span>
            ))}
          </h1>
          <p className="section-subtitle">{t.about.description}</p>
          <div className="hero-actions">
            <a href="#services" className="btn btn-primary">
              {t.about.ctaPrimary}
            </a>
            <a href="#contact" className="btn btn-secondary">
              {t.about.ctaSecondary}
            </a>
          </div>
        </div>

        <div className="hero-scene" aria-hidden="true">
          <svg
            className="hero-scene-svg"
            viewBox="0 0 360 280"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* 1. Blueprint / Wireframe Lines (visible from start, subtle dash shift on scroll) */}
            <g className="scene-blueprint">
              <rect
                className="bp-frame"
                x="20"
                y="20"
                width="320"
                height="240"
                rx="18"
                stroke="currentColor"
                strokeOpacity="0.25"
                strokeWidth="1.5"
                strokeDasharray="6 4"
              />
              <line
                className="bp-axis-h"
                x1="20"
                y1="90"
                x2="340"
                y2="90"
                stroke="currentColor"
                strokeOpacity="0.16"
              />
              <line
                className="bp-axis-v"
                x1="180"
                y1="20"
                x2="180"
                y2="260"
                stroke="currentColor"
                strokeOpacity="0.16"
              />
              <circle
                className="bp-circle"
                cx="95"
                cy="145"
                r="44"
                stroke="currentColor"
                strokeOpacity="0.32"
                strokeDasharray="5 4"
              />
            </g>

            {/* 2. 3D Printed Part (visible from start, layers settle cleanly on scroll) */}
            <g className="scene-part">
              <polygon
                className="scene-part-base"
                points="95,152 138,176 95,200 52,176"
                fill="var(--color-deep-blue)"
                fillOpacity="0.92"
                stroke="var(--color-aqua)"
                strokeWidth="2"
              />
              <polygon
                className="scene-part-mid"
                points="95,126 138,150 138,170 95,194 52,170 52,150"
                fill="var(--color-deep-blue)"
                fillOpacity="0.88"
                stroke="var(--color-aqua)"
                strokeWidth="2"
              />
              <g className="scene-part-top">
                <polygon
                  points="95,98 138,122 95,146 52,122"
                  fill="var(--color-deep-blue)"
                  fillOpacity="0.95"
                  stroke="var(--color-aqua)"
                  strokeWidth="2.5"
                />
                <line x1="95" y1="146" x2="95" y2="194" stroke="var(--color-aqua)" strokeWidth="2" />
              </g>
            </g>

            {/* 3. Digital UI Interface (visible from start, elements align on scroll) */}
            <g className="scene-ui">
              <rect
                className="scene-ui-frame"
                x="176"
                y="62"
                width="144"
                height="156"
                rx="14"
                fill="var(--bg-card)"
                stroke="var(--color-orange)"
                strokeWidth="2.5"
              />
              <g className="scene-ui-header">
                <line x1="176" y1="90" x2="320" y2="90" stroke="var(--border-subtle)" strokeWidth="1.5" />
                <circle cx="192" cy="76" r="3.5" fill="var(--color-orange)" />
                <circle cx="204" cy="76" r="3.5" fill="var(--color-aqua)" />
              </g>
              <rect className="scene-ui-line1" x="192" y="106" width="84" height="10" rx="5" fill="var(--color-aqua)" fillOpacity="0.85" />
              <rect className="scene-ui-line2" x="192" y="126" width="110" height="8" rx="4" fill="currentColor" fillOpacity="0.28" />
              <rect className="scene-ui-line2" x="192" y="142" width="94" height="8" rx="4" fill="currentColor" fillOpacity="0.28" />
              <rect className="scene-ui-cta" x="192" y="168" width="64" height="26" rx="13" fill="var(--color-orange)" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
