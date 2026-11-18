import React from 'react';
import { Filter, RotateCcw, Search } from 'lucide-react';

export function FilterSidebar({
  categories,
  selectedCategory,
  onSelectCategory,
  minPrice,
  maxPrice,
  onPriceChange,
  sortOrder,
  onSortChange,
  searchTerm,
  onSearchChange,
  onResetFilters,
}) {
  return (
    <aside
      aria-label="Product Filters"
      className="glass-panel rounded-2xl p-6 border border-white/60 space-y-6"
    >
      {/* Header & Reset */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200/60">
        <div className="flex items-center gap-2 text-slate-800 font-semibold">
          <Filter className="w-4 h-4 text-indigo-600" />
          <span>Filters & Sort</span>
        </div>
        <button
          onClick={onResetFilters}
          aria-label="Reset all filters"
          className="text-xs font-medium text-slate-500 hover:text-indigo-600 flex items-center gap-1 transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          Reset
        </button>
      </div>

      {/* Search Input */}
      <div>
        <label
          htmlFor="search-input"
          className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2"
        >
          Search
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="search-input"
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-white/70 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
          />
        </div>
      </div>

      {/* Sort Options */}
      <div>
        <label
          htmlFor="sort-select"
          className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2"
        >
          Sort By
        </label>
        <select
          id="sort-select"
          data-testid="sort-select"
          value={sortOrder}
          onChange={(e) => onSortChange(e.target.value)}
          className="w-full py-2 px-3 text-sm bg-white/70 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
        >
          <option value="default">Default (Featured)</option>
          <option value="price-low-high">Price: Low to High</option>
          <option value="price-high-low">Price: High to Low</option>
          <option value="rating-high-low">Rating: Highest First</option>
        </select>
      </div>

      {/* Category Filter */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2.5">
          Categories
        </label>
        <div className="space-y-1.5" role="radiogroup" aria-label="Filter by Category">
          <label className="flex items-center gap-2.5 p-2 rounded-xl text-sm cursor-pointer hover:bg-white/50 transition">
            <input
              type="radio"
              name="category"
              value="all"
              checked={selectedCategory === 'all'}
              onChange={() => onSelectCategory('all')}
              className="text-indigo-600 focus:ring-indigo-500"
            />
            <span className={selectedCategory === 'all' ? 'font-semibold text-indigo-700' : 'text-slate-600'}>
              All Categories
            </span>
          </label>
          {categories.map((category) => (
            <label
              key={category}
              className="flex items-center gap-2.5 p-2 rounded-xl text-sm cursor-pointer hover:bg-white/50 transition capitalize"
            >
              <input
                type="radio"
                name="category"
                value={category}
                checked={selectedCategory === category}
                onChange={() => onSelectCategory(category)}
                className="text-indigo-600 focus:ring-indigo-500"
              />
              <span className={selectedCategory === category ? 'font-semibold text-indigo-700' : 'text-slate-600'}>
                {category}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2.5">
          Price Range ($)
        </label>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label htmlFor="min-price" className="sr-only">Minimum Price</label>
            <input
              id="min-price"
              type="number"
              placeholder="Min"
              min="0"
              value={minPrice}
              onChange={(e) => onPriceChange(e.target.value, maxPrice)}
              data-testid="min-price-input"
              className="w-full px-3 py-2 text-sm bg-white/70 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
            />
          </div>
          <div>
            <label htmlFor="max-price" className="sr-only">Maximum Price</label>
            <input
              id="max-price"
              type="number"
              placeholder="Max"
              min="0"
              value={maxPrice}
              onChange={(e) => onPriceChange(minPrice, e.target.value)}
              data-testid="max-price-input"
              className="w-full px-3 py-2 text-sm bg-white/70 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
            />
          </div>
        </div>
      </div>
    </aside>
  );
}
