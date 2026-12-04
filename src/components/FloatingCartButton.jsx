import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/whatsapp';

export function FloatingCartButton() {
  const { totalItems, totalPrice, isCartOpen, openCart, cartPulseKey } = useCart();

  return (
    <button
      key={cartPulseKey}
      type="button"
      className={`floating-cart ${isCartOpen ? 'floating-cart--hidden' : ''} ${
        cartPulseKey > 0 ? 'floating-cart--pulse' : ''
      }`}
      onClick={openCart}
      aria-label={`Open floating shopping cart (${totalItems} items)`}
    >
      <span className="floating-cart__icon-wrap">
        <ShoppingBag size={22} strokeWidth={1.9} />
        <span className="floating-cart__badge" aria-live="polite">
          {totalItems}
        </span>
      </span>

      <span className="floating-cart__details">
        <span className="floating-cart__label">Cart</span>
        <span className="floating-cart__total">
          {totalItems > 0 ? formatPrice(totalPrice) : 'Empty'}
        </span>
      </span>
    </button>
  );
}
