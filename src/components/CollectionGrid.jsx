import { useMemo, useState } from 'react';
import { PRODUCT_CATEGORIES, products } from '../data/products';
import { ProductCard } from './ProductCard';
import { ProductModal } from './ProductModal';

export function CollectionGrid() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const counts = useMemo(() => {
    const map = { all: products.length };
    products.forEach((p) => {
      map[p.category] = (map[p.category] || 0) + 1;
    });
    return map;
  }, []);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return products;
    return products.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="collection" className="collection section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Our Collection</span>
            <h2 className="section-title">Thoughtfully Crafted Cup Sets</h2>
            <p className="section-subtitle">
              Browse every cup and matching saucer model. Select your favorites and order directly
              through WhatsApp.
            </p>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter cup collection">
            {PRODUCT_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-tab ${isActive ? 'filter-tab--active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  <span>{cat.label}</span>
                  <span className="filter-tab__count">{counts[cat.id] || 0}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="product-grid">
          {filteredProducts.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              index={idx}
              onQuickView={setSelectedProduct}
            />
          ))}
        </div>
      </div>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}
