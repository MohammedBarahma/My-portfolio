export interface SocialLink {
  id: string;
  label: string;
  labelAr: string;
  url: string;
}

export interface SiteConfig {
  /** Personal display name */
  ownerName: {
    en: string;
    ar: string;
  };
  /** Brand / studio name shown in navbar, hero badge, and footer */
  brandName: {
    en: string;
    ar: string;
  };
  /** Monogram initials */
  monogram: string;
  /** Contact email */
  email: string;
  /** WhatsApp phone number in international format */
  whatsappNumber: string;
  /** Location label */
  location: {
    en: string;
    ar: string;
  };
  /** Availability status indicator (no guaranteed schedule claims) */
  availability: {
    isAvailable: boolean;
    en: string;
    ar: string;
  };
  /** Profile photo path or URL */
  profilePhoto: string;
  /** Add your real social links here when ready. Leave empty to avoid fake placeholder links. */
  socialLinks: SocialLink[];
}

export const siteConfig: SiteConfig = {
  ownerName: {
    en: 'Eng. Mohammed',
    ar: 'م. محمد',
  },
  brandName: {
    en: 'Eng. Mohammed',
    ar: 'Eng. Mohammed',
  },
  monogram: 'EM',
  email: 'eng.mohammed.webdev@gmail.com',
  whatsappNumber: '+967783283982',
  location: {
    en: 'Remote',
    ar: 'عن بُعد',
  },
  availability: {
    isAvailable: false,
    en: '',
    ar: '',
  },
  profilePhoto: '/images/profile.webp',
  socialLinks: [],
};

export function isEmailConfigured(): boolean {
  return Boolean(
    siteConfig.email &&
      !siteConfig.email.includes('your-studio-domain.example') &&
      !siteConfig.email.includes('[')
  );
}

export function isWhatsAppConfigured(): boolean {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, '');
  return digits.length >= 8 && !/^0+$/.test(digits);
}

export function buildWhatsAppUrl(message: string): string | null {
  if (!isWhatsAppConfigured()) return null;
  const digits = siteConfig.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
