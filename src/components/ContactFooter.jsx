import { ArrowUpRight, Instagram, Facebook, MessageCircle, Share2 } from 'lucide-react';
import { storeConfig } from '../data/storeConfig';
import { buildWhatsAppContactUrl } from '../utils/whatsapp';

const SOCIAL_ICONS = {
  instagram: Instagram,
  facebook: Facebook,
  tiktok: Share2,
};

export function ContactFooter() {
  const contactUrl = buildWhatsAppContactUrl();

  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="contact-banner">
          <div className="contact-banner__copy">
            <span className="section-eyebrow">Contact &amp; Orders</span>
            <h2 className="contact-banner__title">Ready to Order or Need Assistance?</h2>
            <p className="contact-banner__desc">
              Message us directly on WhatsApp at{' '}
              <strong className="contact-banner__phone">{storeConfig.whatsappDisplay}</strong> for
              personal order confirmation, café bulk inquiries, or availability questions.
            </p>
          </div>

          <div className="contact-banner__cta">
            <a
              href={contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp btn--lg"
            >
              <MessageCircle size={20} strokeWidth={2} />
              <span>Chat on WhatsApp</span>
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <div className="footer__brand">
            <span className="footer__brand-name">{storeConfig.brandName}</span>
            <span className="footer__brand-sub">{storeConfig.brandSubtitle}</span>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            <a href="#home">Home</a>
            <a href="#collection">Our Collection</a>
            <a href="#about">About Us</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="footer__socials" aria-label="Social media links">
            {storeConfig.socialLinks.map((social) => {
              const Icon = SOCIAL_ICONS[social.id] || Share2;
              return (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                  aria-label={`${social.label} (${social.handle})`}
                >
                  <Icon size={16} />
                  <span>{social.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        <div className="footer__legal">
          <p>
            &copy; {storeConfig.copyrightYear} {storeConfig.copyrightOwner}. All rights reserved.
          </p>
          <p className="footer__legal-right">Direct WhatsApp Ordering · Tunisia (DT)</p>
        </div>
      </div>
    </footer>
  );
}
