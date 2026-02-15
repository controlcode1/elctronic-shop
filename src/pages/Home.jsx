import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products, categories } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Filters } from '../components/Filters';
import { ProductSkeleton } from '../components/Skeleton';
import { Search, PackageOpen } from 'lucide-react';

const Home = () => {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  
  // Filters State
  const [activeCategory, setActiveCategory] = useState("All");
  const [priceRange, setPriceRange] = useState(2000);
  const [sortBy, setSortBy] = useState("newest");
  
  const query = searchParams.get('search')?.toLowerCase() || "";

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredProducts = useMemo(() => {
    let result = products.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(query) || p.description.toLowerCase().includes(query);
      const matchesCategory = activeCategory === "All" || p.category === activeCategory;
      const matchesPrice = p.price <= priceRange;
      return matchesSearch && matchesCategory && matchesPrice;
    });

    // Sorting
    if (sortBy === "price-asc") result.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") result.sort((a, b) => b.price - a.price);
    if (sortBy === "rating") result.sort((a, b) => b.rating.rate - a.rating.rate);
    if (sortBy === "newest") result.sort((a, b) => (b.new ? 1 : 0) - (a.new ? 1 : 0));

    return result;
  }, [query, activeCategory, priceRange, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-72 flex-shrink-0">
          <Filters 
            categories={categories}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
        </aside>

        {/* Product Grid Area */}
        <div className="flex-1">
          {/* Header */}
          <div className="flex justify-between items-end mb-8">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
                {activeCategory === "All" ? "Our Collection" : activeCategory}
              </h1>
              <p className="text-slate-500 dark:text-slate-400">
                Displaying {filteredProducts.length} unique items
              </p>
            </div>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => <ProductSkeleton key={i} />)}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 animate-in fade-in duration-500">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center bg-slate-50 dark:bg-slate-900/50 rounded-3xl border border-dashed border-slate-300 dark:border-slate-800">
              <PackageOpen className="w-16 h-16 text-slate-300 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">No products found</h3>
              <p className="text-slate-500 max-w-xs mx-auto">
                Try adjusting your filters or search terms to find what you're looking for.
              </p>
              <button 
                onClick={() => { setActiveCategory("All"); setPriceRange(2000); }}
                className="mt-6 text-indigo-600 font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
