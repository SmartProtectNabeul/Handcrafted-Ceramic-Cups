import { useState } from 'react';
import { Check, Eye, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/whatsapp';

export function ProductCard({ product, index, onQuickView }) {
  const { items, addToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const cartEntry = items.find((item) => item.id === product.id);
  const inCartQty = cartEntry ? cartEntry.quantity : 0;

  const handleAdd = () => {
    addToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <article className="product-card">
      <div className="product-card__media">
        <button
          type="button"
          className="product-card__image-btn"
          onClick={() => onQuickView(product)}
          aria-label={`Quick view ${product.name}`}
        >
          <img
            src={product.image}
            alt={`${product.name} — ${product.categoryLabel}`}
            className="product-card__image"
            loading={index < 4 ? 'eager' : 'lazy'}
            width="1024"
            height="1024"
          />
          <span className="product-card__quick-view" aria-hidden="true">
            <Eye size={15} />
            <span>Quick View</span>
          </span>
        </button>

        {inCartQty > 0 && (
          <span className="product-card__in-cart" aria-label={`${inCartQty} in cart`}>
            <ShoppingBag size={12} />
            <span>{inCartQty} in cart</span>
          </span>
        )}
      </div>

      <div className="product-card__body">
        <div className="product-card__header">
          <p className="product-card__category">{product.categoryLabel}</p>
          <div className="product-card__title-row">
            <h3 className="product-card__title">
              <button
                type="button"
                className="product-card__title-btn"
                onClick={() => onQuickView(product)}
              >
                {product.name}
              </button>
            </h3>
            <span className="product-card__price">{formatPrice(product.price)}</span>
          </div>
        </div>

        <button
          type="button"
          className={`btn btn--add ${justAdded ? 'btn--added' : ''}`}
          onClick={handleAdd}
          aria-label={`Add ${product.name} to cart`}
        >
          {justAdded ? (
            <>
              <Check size={16} strokeWidth={2.2} />
              <span>Added to Cart</span>
            </>
          ) : (
            <>
              <Plus size={16} strokeWidth={2.2} />
              <span>Add to Cart</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
