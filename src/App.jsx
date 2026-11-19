import React, { useState, useMemo, useCallback } from 'react';
import { useProducts } from './hooks/useProducts';
import { Header } from './components/Header';
import { FilterSidebar } from './components/FilterSidebar';
import { ProductGrid } from './components/ProductGrid';
import { Pagination } from './components/Pagination';
import { CartSidebar } from './components/CartSidebar';
import { QuickViewModal } from './components/QuickViewModal';
import { SlidersHorizontal, Sparkles } from 'lucide-react';

const ITEMS_PER_PAGE = 8;

export default function App() {
  const { products, loading, error, refetch } = useProducts();

  // Filters State
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortOrder, setSortOrder] = useState('default');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Extract unique categories dynamically from the fetched product array
  const categories = useMemo(() => {
    const set = new Set();
    products.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [products]);

  // Master useMemo block: Category filter FIRST -> Price filter SECOND -> Search -> SORT resulting array
  const processedProducts = useMemo(() => {
    let result = [...products];

    // 1. Category Filter FIRST
    if (selectedCategory && selectedCategory !== 'all') {
      result = result.filter(
        (product) => product.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // 2. Price Filter SECOND
    const min = parseFloat(minPrice);
    const max = parseFloat(maxPrice);
    if (!isNaN(min)) {
      result = result.filter((product) => product.price >= min);
    }
    if (!isNaN(max)) {
      result = result.filter((product) => product.price <= max);
    }

    // 3. Search Filter
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (product) =>
          product.title.toLowerCase().includes(term) ||
          product.description.toLowerCase().includes(term)
      );
    }

    // 4. SORT the resulting array
    if (sortOrder === 'price-low-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'price-high-low') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOrder === 'rating-high-low') {
      result.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
    }

    return result;
  }, [products, selectedCategory, minPrice, maxPrice, searchTerm, sortOrder]);

  // Total pages and pagination chunking
  const totalPages = Math.ceil(processedProducts.length / ITEMS_PER_PAGE);

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return processedProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [processedProducts, currentPage]);

  const handlePageChange = useCallback((page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handlePriceChange = useCallback((min, max) => {
    setMinPrice(min);
    setMaxPrice(max);
    setCurrentPage(1);
  }, []);

  const handleCategorySelect = useCallback((category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  }, []);

  const handleSortChange = useCallback((order) => {
    setSortOrder(order);
    setCurrentPage(1);
  }, []);

  const handleSearchChange = useCallback((term) => {
    setSearchTerm(term);
    setCurrentPage(1);
  }, []);

  const handleResetFilters = useCallback(() => {
    setSelectedCategory('all');
    setMinPrice('');
    setMaxPrice('');
    setSortOrder('default');
    setSearchTerm('');
    setCurrentPage(1);
  }, []);

  return (
    <div className="min-h-screen flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Global Header */}
      <Header />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Hero Banner with Glassmorphism */}
        <div className="glass-panel rounded-3xl p-6 sm:p-10 mb-8 border border-white/60 relative overflow-hidden">
          <div className="max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold mb-3 border border-indigo-200/50">
              <Sparkles className="w-3.5 h-3.5" />
              Spring / Summer Collection 2026
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
              Curated Essentials for Every Lifestyle.
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Explore high-grade apparel, fine jewelry, and cutting-edge electronics with instant filtering and seamless cart persistence.
            </p>
          </div>
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        </div>

        {/* Mobile Filter Toggle Button */}
        <div className="lg:hidden mb-4 flex justify-between items-center">
          <span className="text-sm font-semibold text-slate-700">
            {processedProducts.length} Products Found
          </span>
          <button
            onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/80 border border-slate-200 text-slate-700 text-xs font-semibold shadow-sm hover:bg-white"
          >
            <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
            {isMobileFiltersOpen ? 'Hide Filters' : 'Show Filters'}
          </button>
        </div>

        {/* Catalog Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          {/* Sidebar for Desktop & Mobile Toggle */}
          <div className={`${isMobileFiltersOpen ? 'block' : 'hidden'} lg:block lg:col-span-1`}>
            <FilterSidebar
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={handleCategorySelect}
              minPrice={minPrice}
              maxPrice={maxPrice}
              onPriceChange={handlePriceChange}
              sortOrder={sortOrder}
              onSortChange={handleSortChange}
              searchTerm={searchTerm}
              onSearchChange={handleSearchChange}
              onResetFilters={handleResetFilters}
            />
          </div>

          {/* Product Grid and Pagination */}
          <div className="lg:col-span-3">
            <div className="hidden lg:flex items-center justify-between mb-4 px-1">
              <span className="text-xs font-medium text-slate-500">
                Showing {processedProducts.length > 0 ? (currentPage - 1) * ITEMS_PER_PAGE + 1 : 0} -{' '}
                {Math.min(currentPage * ITEMS_PER_PAGE, processedProducts.length)} of{' '}
                {processedProducts.length} items
              </span>
            </div>

            <ProductGrid
              products={paginatedProducts}
              loading={loading}
              error={error}
              onRetry={refetch}
            />

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        </div>
      </main>

      {/* Cart Sidebar Drawer */}
      <CartSidebar />

      {/* Quick View Modal */}
      <QuickViewModal />

      {/* Footer */}
      <footer className="glass-panel border-t border-white/50 mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500">
          <p className="mb-2">© 2026 AuraStore Inc. All rights reserved.</p>
          <p className="text-slate-400">
            Crafted with React 19, Tailwind CSS, Zustand, and Dockerized with Nginx.
          </p>
        </div>
      </footer>
    </div>
  );
}
