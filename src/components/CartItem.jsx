import React from 'react';
import { Trash2 } from 'lucide-react';
import { QuantityPicker } from './QuantityPicker';
import { formatCurrency } from '../utils/formatCurrency';
import { useCart } from '../context/CartContext';

export const CartItem = ({ item }) => {
  const { increaseQty, decreaseQty, removeFromCart } = useCart();

  return (
    <div className="flex items-center space-x-4 py-6 border-b border-slate-100 dark:border-slate-800 last:border-0">
      <div className="w-24 h-24 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 flex-shrink-0">
        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
      </div>
      
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-slate-900 dark:text-white truncate">
          {item.title}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
          {item.category}
        </p>
        <p className="font-bold text-slate-900 dark:text-white">
          {formatCurrency(item.price)}
        </p>
      </div>

      <div className="flex flex-col items-end space-y-3">
        <button 
          onClick={() => removeFromCart(item.id)}
          className="text-slate-400 hover:text-rose-500 transition-colors"
        >
          <Trash2 className="w-5 h-5" />
        </button>
        <QuantityPicker 
          value={item.qty} 
          onChange={(val) => {
            if (val > item.qty) increaseQty(item.id);
            else decreaseQty(item.id);
          }} 
        />
      </div>
    </div>
  );
};
