import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';

export const Filters = ({ 
  categories, 
  activeCategory, 
  setActiveCategory, 
  priceRange, 
  setPriceRange,
  sortBy,
  setSortBy
}) => {
  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-8 sticky top-24">
      <div className="flex items-center space-x-2 text-slate-800 dark:text-slate-100 font-bold mb-4">
        <SlidersHorizontal className="w-5 h-5" />
        <span>Filters</span>
      </div>

      {/* Category Filter */}
      <div>
        <h4 className="text-sm font-semibold mb-4 text-slate-900 dark:text-white uppercase tracking-wider">Category</h4>
        <div className="space-y-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                activeCategory === category
                  ? 'bg-indigo-600 text-white font-medium'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider">Price Range</h4>
          <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">${priceRange}</span>
        </div>
        <input
          type="range"
          min="0"
          max="2000"
          step="50"
          value={priceRange}
          onChange={(e) => setPriceRange(Number(e.target.value))}
          className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
        />
        <div className="flex justify-between mt-2 text-[10px] text-slate-400 uppercase font-bold">
          <span>Min: $0</span>
          <span>Max: $2000</span>
        </div>
      </div>

      {/* Sorting */}
      <div>
        <h4 className="text-sm font-semibold mb-4 text-slate-900 dark:text-white uppercase tracking-wider">Sort By</h4>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-lg p-2 text-sm outline-none focus:ring-2 focus:ring-indigo-600"
        >
          <option value="newest">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
    </div>
  );
};
