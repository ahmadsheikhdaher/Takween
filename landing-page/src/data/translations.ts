export type Language = 'ar' | 'en';

export interface ServiceItem {
  id: string;
  icon: 'print3d' | 'graduation' | 'web' | 'mobile' | 'subscriptions';
  title: string;
  description: string;
}

export interface TranslationContent {
  langLabel: string;
  toggleTo: string;
  brandName: string;
  tagline: string;
  nav: {
    about: string;
    services: string;
    contact: string;
  };
  about: {
    eyebrow: string;
    headline: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  services: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    items: ServiceItem[];
  };
  contact: {
    eyebrow: string;
    headline: string;
    subtitle: string;
  };
  footer: {
    rights: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  ar: {
    langLabel: 'العربية',
    toggleTo: 'English',
    brandName: 'تَكوِين',
    tagline: 'فكرة وقطعة',
    nav: {
      about: 'مين نحنا',
      services: 'خدماتنا',
      contact: 'التواصل',
    },
    about: {
      eyebrow: 'مين نحنا',
      headline: 'من فكرتك لقطعة، موقع أو تطبيق.',
      description:
        'تَكوِين استوديو سوري للتصميم والتصنيع الرقمي. منساعدك تحوّل فكرتك لشي قابل للاستخدام: قطعة بديلة ما عم تلاقيها بالسوق، نموذج لمشروع تخرّج، أو موقع أو تطبيق لمشروعك.',
      ctaPrimary: 'استكشف خدماتنا',
      ctaSecondary: 'تواصل معنا',
    },
    services: {
      eyebrow: 'خدماتنا',
      headline: 'حلول متكاملة من الفكرة للتنفيذ',
      subtitle: 'نغطي الجانب الملموس والرقمي بدقة واحترافية عالية.',
      items: [
        {
          id: '3d-printing',
          icon: 'print3d',
          title: 'الطباعة ثلاثية الأبعاد',
          description: 'طباعة نماذج وقطع مخصصة بدقة عالية وخامات متعددة تناسب مشاريعك.',
        },
        {
          id: 'graduation-projects',
          icon: 'graduation',
          title: 'تنفيذ نماذج مشاريع التخرّج',
          description: 'تصميم وتنفيذ النماذج الهندسية والعملية لمشاريع التخرج بأعلى جودة.',
        },
        {
          id: 'web-development',
          icon: 'web',
          title: 'تصميم وبرمجة المواقع',
          description: 'مواقع وتطبيقات ويب سريعة، متجاوبة، ومصممة خصيصاً لهوية مشروعك.',
        },
        {
          id: 'mobile-apps',
          icon: 'mobile',
          title: 'تطوير تطبيقات الموبايل',
          description: 'تطبيقات حديثة لأنظمة Android و iOS بتجربة استخدام سلسة.',
        },
        {
          id: 'digital-subscriptions',
          icon: 'subscriptions',
          title: 'اشتراكات البرامج والمنصات الرقمية',
          description: 'توفير وتفعيل اشتراكات الأدوات والمنصات الرقمية الموثوقة بسهولة.',
        },
      ],
    },
    contact: {
      eyebrow: 'روابط التواصل',
      headline: 'تواصل معنا أو تابع جديدنا',
      subtitle: 'اختر القناة المناسبة للطلبات المباشرة أو لمتابعة أحدث الأعمال.',
    },
    footer: {
      rights: '© 2026 تَكوِين | Takween. جميع الحقوق محفوظة.',
    },
  },
  en: {
    langLabel: 'English',
    toggleTo: 'العربية',
    brandName: 'Takween',
    tagline: 'Concept to Creation',
    nav: {
      about: 'Who We Are',
      services: 'Services',
      contact: 'Contact',
    },
    about: {
      eyebrow: 'Who We Are',
      headline: 'From your idea to a part, a website, or an app.',
      description:
        'Takween is a Syrian design and digital fabrication studio. We turn your ideas into things you can use: a hard-to-find replacement part, a graduation project prototype, or a website or app for your business.',
      ctaPrimary: 'Explore Services',
      ctaSecondary: 'Get in Touch',
    },
    services: {
      eyebrow: 'Our Services',
      headline: 'End-to-end solutions from concept to build',
      subtitle: 'Bridging physical fabrication and digital engineering with precision.',
      items: [
        {
          id: '3d-printing',
          icon: 'print3d',
          title: '3D Printing',
          description: 'High-precision custom parts and prototypes printed with versatile materials.',
        },
        {
          id: 'graduation-projects',
          icon: 'graduation',
          title: 'Graduation Project Prototypes',
          description: 'Engineering and building functional prototypes for university graduation projects.',
        },
        {
          id: 'web-development',
          icon: 'web',
          title: 'Website Design & Development',
          description: 'Fast, responsive websites and web apps tailored to your brand identity.',
        },
        {
          id: 'mobile-apps',
          icon: 'mobile',
          title: 'Mobile App Development',
          description: 'Modern Android and iOS applications built for smooth user experiences.',
        },
        {
          id: 'digital-subscriptions',
          icon: 'subscriptions',
          title: 'Software & Digital Subscriptions',
          description: 'Reliable access and activation for essential software and digital platforms.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact Links',
      headline: 'Reach out or follow our updates',
      subtitle: 'Choose direct messaging for orders or our official channels for updates.',
    },
    footer: {
      rights: '© 2026 Takween | تَكوِين. All rights reserved.',
    },
  },
};
