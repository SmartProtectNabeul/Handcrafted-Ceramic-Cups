import { CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function ToastBanner() {
  const { toastMessage, openCart } = useCart();

  if (!toastMessage) return null;

  return (
    <div className="toast" role="status" aria-live="polite">
      <CheckCircle2 size={17} className="toast__icon" />
      <span className="toast__text">{toastMessage}</span>
      <button type="button" className="toast__action" onClick={openCart}>
        View Cart
      </button>
    </div>
  );
}
