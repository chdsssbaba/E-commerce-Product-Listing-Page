import { create } from 'zustand';

export const useStore = create((set, get) => ({
  // Load initial cart state synchronously from localStorage with safety fallback
  cart: (() => {
    try {
      const stored = localStorage.getItem('shopping_cart');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error('Failed to parse shopping_cart from localStorage', e);
      return [];
    }
  })(),

  isCartOpen: false,
  quickViewProduct: null,
  
  // Cart Actions
  addToCart: (product) => set((state) => {
    const existingIndex = state.cart.findIndex((item) => item.id === product.id);
    let newCart;
    if (existingIndex > -1) {
      newCart = state.cart.map((item, idx) =>
        idx === existingIndex ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      newCart = [
        ...state.cart,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          category: product.category,
          quantity: 1,
        },
      ];
    }
    return { cart: newCart };
  }),

  removeFromCart: (productId) => set((state) => ({
    cart: state.cart.filter((item) => item.id !== productId),
  })),

  updateQuantity: (productId, newQuantity) => set((state) => {
    if (newQuantity <= 0) {
      return { cart: state.cart.filter((item) => item.id !== productId) };
    }
    return {
      cart: state.cart.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      ),
    };
  }),

  clearCart: () => set({ cart: [] }),

  // UI State Actions
  setIsCartOpen: (isOpen) => set({ isCartOpen: isOpen }),
  setQuickViewProduct: (product) => set({ quickViewProduct: product }),
}));

// Synchronize state changes to localStorage
useStore.subscribe((state) => {
  try {
    localStorage.setItem('shopping_cart', JSON.stringify(state.cart));
  } catch (e) {
    console.error('Failed to persist shopping_cart to localStorage', e);
  }
});
