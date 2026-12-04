import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  formatPrice,
} from '../utils/whatsapp';

export function CartDrawer() {
  const {
    items,
    totalItems,
    totalPrice,
    isCartOpen,
    closeCart,
    incrementQuantity,
    decrementQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const [showMessagePreview, setShowMessagePreview] = useState(false);

  useEffect(() => {
    if (!isCartOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeCart();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isCartOpen, closeCart]);

  const whatsappUrl =
    items.length > 0 ? buildWhatsAppOrderUrl(items, totalPrice) : '#';
  const whatsappPreviewText =
    items.length > 0 ? buildWhatsAppOrderMessage(items, totalPrice) : '';

  const handleBrowseCollection = () => {
    closeCart();
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className={`cart-overlay ${isCartOpen ? 'cart-overlay--open' : ''}`}
      aria-hidden={!isCartOpen}
      onClick={closeCart}
    >
      <aside
        className={`cart-drawer ${isCartOpen ? 'cart-drawer--open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cart-drawer__header">
          <div className="cart-drawer__title-wrap">
            <ShoppingBag size={20} strokeWidth={1.8} />
            <h2 className="cart-drawer__title">Your Cart</h2>
            <span className="cart-drawer__count">{totalItems}</span>
          </div>

          <div className="cart-drawer__header-actions">
            {items.length > 0 && (
              <button
                type="button"
                className="cart-drawer__clear"
                onClick={clearCart}
              >
                Clear
              </button>
            )}
            <button
              type="button"
              className="cart-drawer__close"
              onClick={closeCart}
              aria-label="Close shopping cart"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty__icon" aria-hidden="true">
                <ShoppingBag size={30} strokeWidth={1.5} />
              </div>
              <h3 className="cart-empty__title">Your cart is empty</h3>
              <p className="cart-empty__desc">
                Explore our ceramic cup &amp; saucer sets and add your favorites to place an order
                via WhatsApp.
              </p>
              <button
                type="button"
                className="btn btn--primary"
                onClick={handleBrowseCollection}
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <ul className="cart-items">
              {items.map((item) => {
                const subtotal = Number(item.price) * item.quantity;
                return (
                  <li key={item.id} className="cart-item">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="cart-item__image"
                      width="80"
                      height="80"
                    />

                    <div className="cart-item__info">
                      <div className="cart-item__top">
                        <div>
                          <h3 className="cart-item__name">{item.name}</h3>
                          <p className="cart-item__unit">
                            Unit price: <span>{formatPrice(item.price)}</span>
                          </p>
                        </div>

                        <button
                          type="button"
                          className="cart-item__remove"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.name} from cart`}
                          title="Remove product"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div className="cart-item__bottom">
                        <div className="qty-control qty-control--sm">
                          <button
                            type="button"
                            className="qty-control__btn"
                            onClick={() => decrementQuantity(item.id)}
                            aria-label={`Decrease quantity of ${item.name}`}
                          >
                            <Minus size={14} />
                          </button>
                          <span className="qty-control__val" aria-live="polite">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            className="qty-control__btn"
                            onClick={() => incrementQuantity(item.id)}
                            aria-label={`Increase quantity of ${item.name}`}
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <div className="cart-item__subtotal">
                          <span className="cart-item__subtotal-label">Subtotal</span>
                          <strong className="cart-item__subtotal-val">
                            {formatPrice(subtotal)}
                          </strong>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-summary">
              <div className="cart-summary__row">
                <span>Items ({totalItems})</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <div className="cart-summary__total">
                <span>Order Total</span>
                <strong>{formatPrice(totalPrice)}</strong>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp btn--lg btn--full"
            >
              <MessageCircle size={20} strokeWidth={2} />
              <span>Order via WhatsApp</span>
              <ArrowUpRight size={17} strokeWidth={2} />
            </a>

            <div className="cart-drawer__meta-row">
              <p className="cart-drawer__note">
                Direct WhatsApp confirmation — no online payment required.
              </p>
              <button
                type="button"
                className="cart-drawer__preview-toggle"
                onClick={() => setShowMessagePreview((v) => !v)}
              >
                {showMessagePreview ? 'Hide message' : 'Preview message'}
              </button>
            </div>

            {showMessagePreview && (
              <pre className="cart-drawer__preview-box">{whatsappPreviewText}</pre>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
