import { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/whatsapp';

export function ProductModal({ product, onClose }) {
  const { addToCart, openCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const handleAddAndClose = () => {
    addToCart(product, quantity);
    onClose();
  };

  const handleAddAndViewCart = () => {
    addToCart(product, quantity);
    onClose();
    openCart();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-panel__close"
          onClick={onClose}
          aria-label="Close product preview"
        >
          <X size={20} />
        </button>

        <div className="modal-panel__grid">
          <div className="modal-panel__media">
            <img
              src={product.image}
              alt={`${product.name} — ${product.categoryLabel}`}
              className="modal-panel__image"
            />
          </div>

          <div className="modal-panel__details">
            <p className="modal-panel__category">{product.categoryLabel}</p>
            <h2 id="modal-product-title" className="modal-panel__title">
              {product.name}
            </h2>
            <p className="modal-panel__price">{formatPrice(product.price)}</p>

            <p className="modal-panel__desc">
              Handcrafted glazed ceramic cup paired with its matching saucer. Designed for espresso,
              cappuccino, coffee, or tea rituals at home or in cafés.
            </p>

            <div className="modal-panel__qty-row">
              <span className="modal-panel__qty-label">Quantity</span>
              <div className="qty-control">
                <button
                  type="button"
                  className="qty-control__btn"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus size={15} />
                </button>
                <span className="qty-control__val" aria-live="polite">
                  {quantity}
                </span>
                <button
                  type="button"
                  className="qty-control__btn"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                >
                  <Plus size={15} />
                </button>
              </div>
            </div>

            <div className="modal-panel__subtotal">
              <span>Subtotal</span>
              <strong>{formatPrice(product.price * quantity)}</strong>
            </div>

            <div className="modal-panel__actions">
              <button
                type="button"
                className="btn btn--primary btn--lg btn--full"
                onClick={handleAddAndClose}
              >
                <ShoppingBag size={18} />
                <span>Add to Cart</span>
              </button>
              <button
                type="button"
                className="btn btn--secondary btn--lg btn--full"
                onClick={handleAddAndViewCart}
              >
                Add &amp; Open Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
