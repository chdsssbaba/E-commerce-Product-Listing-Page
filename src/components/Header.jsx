import React from 'react';
import { ShoppingBag, Sparkles } from 'lucide-react';
import { useStore } from '../store/useStore';

export function Header() {
  const cart = useStore((state) => state.cart);
  const setIsCartOpen = useStore((state) => state.setIsCartOpen);

  const totalItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="sticky top-0 z-30 glass-nav transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-600 bg-clip-text text-transparent">
              AuraStore
            </span>
            <span className="hidden sm:inline-block ml-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-200/50">
              Modern E-Commerce
            </span>
          </div>
        </div>

        {/* Right Nav: Cart Toggle */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setIsCartOpen(true)}
            data-testid="cart-toggle-btn"
            aria-label={`Shopping cart containing ${totalItemsCount} items`}
            className="relative flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-white/70 hover:bg-white text-slate-700 hover:text-indigo-600 border border-slate-200/80 shadow-sm transition-all duration-200 hover:shadow active:scale-95 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="hidden sm:inline font-medium text-sm">Cart</span>
            {totalItemsCount > 0 && (
              <span
                data-testid="cart-badge-count"
                className="inline-flex items-center justify-center text-xs font-bold w-5 h-5 rounded-full bg-indigo-600 text-white animate-in zoom-in-50 duration-200"
              >
                {totalItemsCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
