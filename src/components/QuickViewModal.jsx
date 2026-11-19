import React, { useRef } from 'react';
import { X, Star, ShoppingCart, Tag, ShieldCheck, Truck } from 'lucide-react';
import { useStore } from '../store/useStore';
import { useFocusTrap } from '../hooks/useFocusTrap';

export function QuickViewModal() {
  const quickViewProduct = useStore((state) => state.quickViewProduct);
  const setQuickViewProduct = useStore((state) => state.setQuickViewProduct);
  const addToCart = useStore((state) => state.addToCart);
  const cart = useStore((state) => state.cart);

  const containerRef = useRef(null);
  const isOpen = Boolean(quickViewProduct);

  useFocusTrap(isOpen, containerRef, () => setQuickViewProduct(null));

  if (!isOpen || !quickViewProduct) return null;

  const cartItem = cart.find((item) => item.id === quickViewProduct.id);
  const isInCart = Boolean(cartItem);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Details for ${quickViewProduct.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200"
    >
      {/* Backdrop */}
      <div
        onClick={() => setQuickViewProduct(null)}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
      />

      {/* Modal Dialog Card */}
      <div
        ref={containerRef}
        data-testid="quick-view-modal"
        className="relative w-full max-w-2xl glass-modal rounded-3xl p-6 sm:p-8 overflow-hidden shadow-2xl border border-white/80 z-10 animate-in zoom-in-95 duration-200"
      >
        {/* Close Button */}
        <button
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close details dialog"
          data-testid="close-quickview-btn"
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100/80 transition focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Image Container */}
          <div className="bg-white/90 rounded-2xl p-6 flex items-center justify-center border border-slate-100 shadow-sm aspect-square">
            <img
              src={quickViewProduct.image}
              alt={quickViewProduct.title}
              className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-between">
            <div>
              {/* Category */}
              <div className="flex items-center gap-2 mb-2">
                <Tag className="w-3.5 h-3.5 text-indigo-600" />
                <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                  {quickViewProduct.category}
                </span>
              </div>

              {/* Title */}
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-tight mb-3">
                {quickViewProduct.title}
              </h2>

              {/* Rating */}
              <div className="flex items-center space-x-2 text-xs text-slate-500 mb-4">
                <div className="flex items-center text-amber-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="ml-1 font-semibold text-slate-700">
                    {quickViewProduct.rating?.rate?.toFixed(1) || '0.0'}
                  </span>
                </div>
                <span>•</span>
                <span>{quickViewProduct.rating?.count || 0} customer reviews</span>
              </div>

              {/* Price */}
              <div className="mb-4">
                <span className="text-2xl font-extrabold text-slate-900">
                  ${quickViewProduct.price?.toFixed(2)}
                </span>
              </div>

              {/* Full Description */}
              <div className="mb-6">
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Description
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-h-40 overflow-y-auto pr-2">
                  {quickViewProduct.description}
                </p>
              </div>

              {/* Value Badges */}
              <div className="grid grid-cols-2 gap-2 mb-6 text-[11px] text-slate-500">
                <div className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-50 border border-slate-100">
                  <Truck className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                  <span>Free standard shipping</span>
                </div>
                <div className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-50 border border-slate-100">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Authenticity verified</span>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <button
              onClick={() => {
                addToCart(quickViewProduct);
              }}
              aria-label={`Add ${quickViewProduct.title} to cart`}
              className={`w-full py-3 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 shadow-lg transition-all active:scale-98 ${
                isInCart
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-500/20'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/25'
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
              <span>
                {isInCart
                  ? `In Cart (${cartItem.quantity}) - Add Another`
                  : 'Add to Cart'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
