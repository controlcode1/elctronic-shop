import React from 'react';
import { ShoppingCart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from './Toast';
import { formatCurrency } from '../utils/formatCurrency';

export const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product, 1);
    addToast(`${product.title} added to cart!`, 'success');
  };

  return (
    <Link 
      to={`/product/${product.id}`}
      className="group relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      {/* Badge */}
      {product.new && (
        <span className="absolute top-3 left-3 z-10 bg-indigo-600 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
          New Arrival
        </span>
      )}

      {/* Image Container */}
      <div className="aspect-[4/5] overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Quick Add Button */}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-4 right-4 p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-full shadow-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-600"
        >
          <ShoppingCart className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
            {product.category}
          </span>
          <div className="flex items-center space-x-1 text-amber-500">
            <Star className="w-3 h-3 fill-current" />
            <span className="text-xs font-semibold">{product.rating.rate}</span>
          </div>
        </div>
        
        <h3 className="font-semibold text-slate-800 dark:text-slate-100 line-clamp-1 mb-2">
          {product.title}
        </h3>
        
        <p className="text-lg font-bold text-slate-900 dark:text-white">
          {formatCurrency(product.price)}
        </p>
      </div>
    </Link>
  );
};
