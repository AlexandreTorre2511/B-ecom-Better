import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'bb-cart';
const CartContext = createContext(null);

const readStoredCart = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const loaded = useRef(false);
  const [toast, setToast] = useState(null);
  const timer = useRef();

  // Lecture après le premier rendu pour que le HTML pré-rendu et le client coïncident.
  useEffect(() => {
    setItems(readStoredCart());
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // stockage indisponible : le panier reste en mémoire
    }
  }, [items]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const addItem = useCallback((product, options = {}) => {
    setItems((current) => [...current, { slug: product.slug, price: product.price, ...options }]);
    clearTimeout(timer.current);
    setToast({ id: Date.now(), name: product.name });
    timer.current = setTimeout(() => setToast(null), 2200);
  }, []);

  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <CartContext.Provider value={{ items, count: items.length, total, addItem, toast }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
