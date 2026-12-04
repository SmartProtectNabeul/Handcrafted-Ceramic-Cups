/**
 * ============================================================================
 * STORE CONFIGURATION — EDITABLE SETTINGS
 * ============================================================================
 * Update your brand name, WhatsApp number, contact email, and social media
 * links here. All sections of the landing page read from this file.
 */
export const storeConfig = {
  // Replace with your real brand or café/atelier name
  brandName: 'MAISON TASSE',
  brandSubtitle: '+216 56 026 270',

  // WhatsApp Click-to-Chat settings
  // Keep `whatsappDigits` without '+' or spaces for wa.me links
  whatsappDisplay: '+216 56 026 270',
  whatsappDigits: '21656026270',
  whatsappDefaultGreeting:
    'Hello! I have a question about your ceramic cup collection.',

  // Contact & Social Media links (Replace placeholder URLs with your real pages)
  socialLinks: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@yourbrand.cups',
      url: 'https://instagram.com/', // EDITABLE PLACEHOLDER
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'Your Brand Page',
      url: 'https://facebook.com/', // EDITABLE PLACEHOLDER
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      handle: '@yourbrand.cups',
      url: 'https://tiktok.com/', // EDITABLE PLACEHOLDER
    },
  ],

  // Copyright footer text
  copyrightYear: new Date().getFullYear(),
  copyrightOwner: 'MAISON TASSE', // EDITABLE PLACEHOLDER
};
