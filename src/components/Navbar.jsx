import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { storeConfig } from '../data/storeConfig';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Collection', href: '#collection' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const { totalItems, openCart } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="brand" aria-label={`${storeConfig.brandName} Home`}>
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none" className="brand__svg">
              <path
                d="M6 12C6 10.8954 6.89543 10 8 10H20C21.1046 10 22 10.8954 22 12V17C22 21.4183 18.4183 25 14 25C9.58172 25 6 21.4183 6 17V12Z"
                stroke="currentColor"
                strokeWidth="1.75"
              />
              <path
                d="M22 12.5H24.2C25.7464 12.5 27 13.7536 27 15.3V16.2C27 17.7464 25.7464 19 24.2 19H22"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <path
                d="M4 27.5H24"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="brand__text">
            <span className="brand__name">{storeConfig.brandName}</span>
            <span className="brand__sub">{storeConfig.brandSubtitle}</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-links__item">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="nav-cart-btn"
            onClick={openCart}
            aria-label={`Open shopping cart with ${totalItems} items`}
          >
            <ShoppingBag size={20} strokeWidth={1.8} />
            <span className="nav-cart-btn__label">Cart</span>
            <span className="nav-cart-btn__badge" aria-live="polite">
              {totalItems}
            </span>
          </button>

          <button
            type="button"
            className="nav-mobile-toggle"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="mobile-drawer" aria-label="Mobile navigation">
          <div className="container mobile-drawer__links">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="mobile-drawer__link"
                onClick={handleNavClick}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
