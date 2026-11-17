import React from 'react';
import { ProductCard } from './ProductCard';
import { PackageOpen } from 'lucide-react';

export function ProductGrid({ products, loading, error, onRetry }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="glass-panel rounded-2xl overflow-hidden p-4 border border-white/50 animate-pulse flex flex-col justify-between h-[380px]"
          >
            <div className="w-full h-48 bg-slate-200/60 rounded-xl mb-4" />
            <div className="space-y-2">
              <div className="h-4 bg-slate-200/80 rounded w-5/6" />
              <div className="h-4 bg-slate-200/50 rounded w-1/2" />
            </div>
            <div className="pt-4 flex items-center justify-between mt-auto">
              <div className="h-6 bg-slate-200/70 rounded w-16" />
              <div className="h-9 bg-slate-200/80 rounded-xl w-24" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-panel rounded-2xl p-8 text-center max-w-lg mx-auto my-12 border border-rose-200/60">
        <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-500 mx-auto flex items-center justify-center mb-3">
          !
        </div>
        <h3 className="text-lg font-semibold text-slate-800 mb-1">Failed to Load Products</h3>
        <p className="text-sm text-slate-500 mb-4">{error}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition shadow-sm"
          >
            Try Again
          </button>
        )}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="glass-panel rounded-2xl p-12 text-center max-w-md mx-auto my-12 border border-slate-200/60">
        <PackageOpen className="w-12 h-12 text-slate-400 mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-slate-800 mb-1">No Products Found</h3>
        <p className="text-sm text-slate-500">
          Try adjusting your search criteria, category selection, or price range filters.
        </p>
      </div>
    );
  }

  return (
    <div
      data-testid="product-grid"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
