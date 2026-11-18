import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Pagination Navigation"
      className="flex items-center justify-center gap-2 mt-12 py-4"
    >
      {/* Previous Page */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous Page"
        data-testid="prev-page-btn"
        className="flex items-center justify-center p-2 rounded-xl border border-slate-200 bg-white/70 text-slate-700 hover:bg-white hover:text-indigo-600 disabled:opacity-40 disabled:cursor-not-allowed transition shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Numerical Page List */}
      <div className="flex items-center gap-1">
        {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNumber) => (
          <button
            key={pageNumber}
            onClick={() => onPageChange(pageNumber)}
            aria-label={`Page ${pageNumber}`}
            aria-current={currentPage === pageNumber ? 'page' : undefined}
            className={`w-9 h-9 rounded-xl text-xs font-semibold transition-all duration-150 flex items-center justify-center ${
              currentPage === pageNumber
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25'
                : 'bg-white/60 text-slate-600 hover:bg-white hover:text-indigo-600 border border-slate-200/70'
            }`}
          >
            {pageNumber}
          </button>
        ))}
      </div>

      {/* Next Page */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next Page"
        data-testid="next-page-btn"
        className="flex items-center justify-center p-2 rounded-xl border border-slate-200 bg-white/70 text-slate-700 hover:bg-white hover:text-indigo-600 disabled:opacity-40 disabled:cursor-not-allowed transition shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </nav>
  );
}
