import React, { useRef, useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useStore } from '../store/useStore';
import { useFocusTrap } from '../hooks/useFocusTrap';
import confetti from 'canvas-confetti';

export function CartSidebar() {
  const isCartOpen = useStore((state) => state.isCartOpen);
  const setIsCartOpen = useStore((state) => state.setIsCartOpen);
  const cart = useStore((state) => state.cart);
  const updateQuantity = useStore((state) => state.updateQuantity);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const clearCart = useStore((state) => state.clearCart);

  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const containerRef = useRef(null);
  useFocusTrap(isCartOpen, containerRef, () => setIsCartOpen(false));

  const totalItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const grandTotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutSuccess(true);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
      setTimeout(() => {
        clearCart();
        setCheckoutSuccess(false);
        setIsCartOpen(false);
      }, 2000);
    }, 800);
  };

  if (!isCartOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart Drawer"
      className="fixed inset-0 z-50 overflow-hidden animate-in fade-in duration-200"
    >
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <aside
          ref={containerRef}
          data-testid="cart-sidebar"
          className="w-screen max-w-md glass-panel bg-white/90 backdrop-blur-2xl flex flex-col shadow-2xl border-l border-white/60"
        >
          {/* Header */}
          <div className="p-6 border-b border-slate-200/60 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-indigo-600" />
              <h2 className="text-lg font-bold text-slate-800">Your Cart</h2>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100">
                {totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'}
              </span>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              aria-label="Close cart drawer"
              data-testid="close-cart-btn"
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {checkoutSuccess ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-4 animate-bounce" />
                <h3 className="text-xl font-bold text-slate-800 mb-2">Order Confirmed!</h3>
                <p className="text-sm text-slate-500">
                  Thank you for your purchase. We are preparing your order.
                </p>
              </div>
            ) : cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 text-slate-400">
                <ShoppingBag className="w-16 h-16 mb-4 stroke-[1.2]" />
                <h3 className="text-base font-semibold text-slate-700 mb-1">Your cart is empty</h3>
                <p className="text-xs text-slate-500 max-w-xs">
                  Discover trending styles and accessories to add to your bag.
                </p>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  data-testid="cart-item"
                  className="flex gap-4 p-3.5 rounded-xl bg-white/70 border border-slate-200/60 shadow-sm"
                >
                  {/* Item Image */}
                  <div className="w-20 h-20 bg-white rounded-lg p-2 flex items-center justify-center shrink-0 border border-slate-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  {/* Item Info */}
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <h4 className="text-xs font-semibold text-slate-800 line-clamp-1 mb-1">
                        {item.title}
                      </h4>
                      <p className="text-xs font-medium text-slate-500">
                        ${item.price.toFixed(2)} each
                      </p>
                    </div>

                    {/* Quantity Controls & Remove */}
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-slate-200 rounded-lg bg-white/80">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.title}`}
                          data-testid="decrement-quantity-btn"
                          className="p-1 hover:bg-slate-100 text-slate-600 rounded-l-md transition"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span
                          data-testid="item-quantity"
                          className="px-2.5 text-xs font-bold text-slate-800 min-w-6 text-center"
                        >
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          aria-label={`Increase quantity of ${item.title}`}
                          data-testid="increment-quantity-btn"
                          className="p-1 hover:bg-slate-100 text-slate-600 rounded-r-md transition"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-slate-900">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.title} from cart`}
                          data-testid="remove-item-btn"
                          className="text-slate-400 hover:text-rose-500 p-1 transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer: Grand Total & Checkout */}
          {cart.length > 0 && !checkoutSuccess && (
            <div className="p-6 border-t border-slate-200/60 bg-white/80 space-y-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal</span>
                  <span>${grandTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Estimated Tax & Shipping</span>
                  <span className="text-emerald-600 font-medium">Free</span>
                </div>
                <div className="flex justify-between text-base font-bold text-slate-900 pt-2 border-t border-slate-200/50">
                  <span>Grand Total</span>
                  <span data-testid="cart-grand-total">
                    ${grandTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={clearCart}
                  aria-label="Clear all items in cart"
                  className="px-3 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold transition"
                >
                  Clear
                </button>
                <button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  aria-label="Proceed to checkout"
                  className="flex-1 py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 transition disabled:opacity-50"
                >
                  {isCheckingOut ? (
                    <span>Processing...</span>
                  ) : (
                    <>
                      <span>Checkout</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
