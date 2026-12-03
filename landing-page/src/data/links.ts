export type PlatformType = 'whatsapp' | 'telegram' | 'instagram' | 'facebook';

export interface ContactLink {
  id: string;
  platform: PlatformType;
  url: string;
  label: {
    ar: string;
    en: string;
  };
}

export const contactLinks: ContactLink[] = [
  {
    id: 'whatsapp-business',
    platform: 'whatsapp',
    url: 'https://wa.me/message/OSUZYEJJN2SWD1',
    label: {
      ar: 'واتساب للطلبات والتواصل والاستفسارات',
      en: 'WhatsApp for Orders & Inquiries',
    },
  },
  {
    id: 'whatsapp-channel',
    platform: 'whatsapp',
    url: 'https://whatsapp.com/channel/0029VbEDOxBHVvTV6EDvcK3k',
    label: {
      ar: 'قناة واتساب',
      en: 'WhatsApp Channel',
    },
  },
  {
    id: 'telegram-direct',
    platform: 'telegram',
    url: 'https://t.me/Takweenlab',
    label: {
      ar: 'تيليغرام للطلبات والتواصل والاستفسارات',
      en: 'Telegram for Orders & Inquiries',
    },
  },
  {
    id: 'telegram-channel',
    platform: 'telegram',
    url: 'https://t.me/takweenlabsy',
    label: {
      ar: 'قناة تيليجرام',
      en: 'Telegram Channel',
    },
  },
  {
    id: 'instagram',
    platform: 'instagram',
    url: 'https://www.instagram.com/takweenlabsy/',
    label: {
      ar: 'صفحتنا على إنستغرام',
      en: 'Our Instagram Page',
    },
  },
  {
    id: 'facebook',
    platform: 'facebook',
    url: 'https://facebook.com/takweenlabsy',
    label: {
      ar: 'صفحتنا على فيسبوك',
      en: 'Our Facebook Page',
    },
  },
];
