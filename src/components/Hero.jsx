import { useMemo, useState } from 'react';
import { ArrowDown, ArrowRight, MessageCircle } from 'lucide-react';
import { products } from '../data/products';
import { buildWhatsAppContactUrl } from '../utils/whatsapp';

export function Hero() {
  const featuredCups = useMemo(
    () => products.filter((p) => p.heroFeatured),
    []
  );
  // Default hero cup: Cup Model 05 ("good morning / Drink coffee" studio photo)
  const defaultCup =
    featuredCups.find((c) => c.id === 'cup-05') || featuredCups[0] || products[0];
  const [activeCup, setActiveCup] = useState(defaultCup);

  const handleExploreClick = (e) => {
    const el = document.getElementById('collection');
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <span className="hero__eyebrow">Curated Ceramic Tableware</span>
          <h1 className="hero__title">The Perfect Cup for Every Moment.</h1>
          <p className="hero__subtitle">
            Discover our collection of beautifully designed cups, made to elevate every sip.
          </p>

          <div className="hero__cta-group">
            <a
              href="#collection"
              className="btn btn--primary btn--lg"
              onClick={handleExploreClick}
            >
              <span>Explore Collection</span>
              <ArrowDown size={18} strokeWidth={2} />
            </a>

            <a
              href={buildWhatsAppContactUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost btn--lg"
            >
              <MessageCircle size={18} strokeWidth={1.9} />
              <span>Order via WhatsApp</span>
            </a>
          </div>

          <div className="hero__highlights" aria-label="Collection highlights">
            <div className="hero__stat">
              <span className="hero__stat-value">{products.length}</span>
              <span className="hero__stat-label">Unique Cup Models</span>
            </div>
            <div className="hero__divider" aria-hidden="true" />
            <div className="hero__stat">
              <span className="hero__stat-value">Set of 2</span>
              <span className="hero__stat-label">Cup &amp; Matching Saucer</span>
            </div>
            <div className="hero__divider" aria-hidden="true" />
            <div className="hero__stat">
              <span className="hero__stat-value">1-Click</span>
              <span className="hero__stat-label">WhatsApp Checkout</span>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__frame">
            <img
              src={activeCup.image}
              alt={`${activeCup.name} — ${activeCup.categoryLabel}`}
              className="hero__image"
            />
            <div className="hero__caption">
              <div>
                <p className="hero__caption-name">{activeCup.name}</p>
                <p className="hero__caption-meta">{activeCup.categoryLabel}</p>
              </div>
              <a
                href="#collection"
                onClick={handleExploreClick}
                className="hero__caption-link"
                aria-label="Browse all cups in collection"
              >
                <span>View all</span>
                <ArrowRight size={15} />
              </a>
            </div>
          </div>

          {featuredCups.length > 1 && (
            <div className="hero__thumbs" role="group" aria-label="Preview featured studio cups">
              {featuredCups.map((cup) => {
                const isActive = cup.id === activeCup.id;
                return (
                  <button
                    key={cup.id}
                    type="button"
                    className={`hero__thumb ${isActive ? 'hero__thumb--active' : ''}`}
                    onClick={() => setActiveCup(cup)}
                    aria-label={`Preview ${cup.name}`}
                    aria-pressed={isActive}
                  >
                    <img src={cup.image} alt={cup.name} />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
