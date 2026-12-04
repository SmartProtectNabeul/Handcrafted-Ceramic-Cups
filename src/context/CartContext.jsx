import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { products } from '../data/products';

const CART_STORAGE_KEY = 'cup_atelier_cart_v1';

const CartContext = createContext(null);

function loadStoredCart() {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    // Reconcile against live product catalog so edited names/prices/images stay fresh
    const productMap = new Map(products.map((p) => [p.id, p]));
    return parsed
      .map((entry) => {
        if (!entry || typeof entry.id !== 'string') return null;
        const catalogItem = productMap.get(entry.id);
        const qty = Math.max(1, Math.floor(Number(entry.quantity) || 0));
        if (!qty) return null;
        if (catalogItem) {
          return {
            id: catalogItem.id,
            name: catalogItem.name,
            price: catalogItem.price,
            image: catalogItem.image,
            categoryLabel: catalogItem.categoryLabel,
            quantity: qty,
          };
        }
        return null;
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadStoredCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [cartPulseKey, setCartPulseKey] = useState(0);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  }, [items]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (message) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastMessage(message);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  };

  const addToCart = (product, amount = 1) => {
    const safeAmount = Math.max(1, Math.floor(Number(amount) || 1));
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + safeAmount }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          categoryLabel: product.categoryLabel,
          quantity: safeAmount,
        },
      ];
    });
    setCartPulseKey((k) => k + 1);
    showToast(`${product.name} added to cart`);
  };

  const updateQuantity = (productId, nextQuantity) => {
    const qty = Math.floor(Number(nextQuantity) || 0);
    if (qty <= 0) {
      setItems((prev) => prev.filter((item) => item.id !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: qty } : item
      )
    );
  };

  const incrementQuantity = (productId) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decrementQuantity = (productId) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId) => {
    setItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0),
    [items]
  );

  const value = {
    items,
    totalItems,
    totalPrice,
    isCartOpen,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
    toggleCart: () => setIsCartOpen((open) => !open),
    addToCart,
    updateQuantity,
    incrementQuantity,
    decrementQuantity,
    removeFromCart,
    clearCart,
    toastMessage,
    cartPulseKey,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
