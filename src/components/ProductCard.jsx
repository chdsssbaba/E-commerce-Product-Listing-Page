import React from 'react';
import { Star, Eye, ShoppingCart, Check } from 'lucide-react';
import { useStore } from '../store/useStore';

export function ProductCard({ product }) {
  const addToCart = useStore((state) => state.addToCart);
  const setQuickViewProduct = useStore((state) => state.setQuickViewProduct);
  const cart = useStore((state) => state.cart);

  const cartItem = cart.find((item) => item.id === product.id);
  const isInCart = Boolean(cartItem);

  return (
    <article
      data-testid="product-card"
      className="glass-card rounded-2xl overflow-hidden flex flex-col group border border-white/60 hover:border-indigo-300"
    >
      {/* Product Image Container */}
      <div className="relative pt-[80%] bg-white/50 p-6 overflow-hidden flex items-center justify-center">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="absolute inset-4 max-h-[80%] max-w-[80%] m-auto object-contain transition-transform duration-500 group-hover:scale-108"
        />
        
        {/* Quick View Button overlay */}
        <div className="absolute inset-0 bg-slate-900/10 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2 p-4">
          <button
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.title}`}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/95 text-slate-800 text-xs font-semibold shadow-lg hover:bg-white hover:text-indigo-600 transition-all transform translate-y-2 group-hover:translate-y-0"
          >
            <Eye className="w-3.5 h-3.5" />
            Quick View
          </button>
        </div>

        {/* Category Pill */}
        <span className="absolute top-3 left-3 text-[11px] font-medium tracking-wide px-2.5 py-1 rounded-full bg-slate-900/5 backdrop-blur-md text-slate-600 capitalize">
          {product.category}
        </span>
      </div>

      {/* Details Container */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Title */}
          <h3
            title={product.title}
            className="font-medium text-slate-800 text-sm line-clamp-2 leading-snug mb-2 group-hover:text-indigo-600 transition-colors"
          >
            {product.title}
          </h3>

          {/* Rating */}
          <div className="flex items-center space-x-1.5 text-xs text-slate-500 mb-3">
            <div className="flex items-center text-amber-500">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="ml-1 font-semibold text-slate-700">
                {product.rating?.rate?.toFixed(1) || '0.0'}
              </span>
            </div>
            <span>•</span>
            <span>{product.rating?.count || 0} reviews</span>
          </div>
        </div>

        {/* Footer: Price & Add to Cart */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 mt-auto">
          <div>
            <span className="text-xs text-slate-400 block font-normal">Price</span>
            <span className="text-lg font-bold text-slate-900">
              ${product.price?.toFixed(2)}
            </span>
          </div>

          <button
            onClick={() => addToCart(product)}
            data-testid="add-to-cart-btn"
            aria-label={`Add ${product.title} to cart`}
            className={`px-3.5 py-2 rounded-xl font-medium text-xs flex items-center gap-1.5 transition-all shadow-sm active:scale-95 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
              isInCart
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-500/20'
            }`}
          >
            {isInCart ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added ({cartItem.quantity})</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
