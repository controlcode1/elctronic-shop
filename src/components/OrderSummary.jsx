import React from 'react';
import { formatCurrency } from '../utils/formatCurrency';
import { useCart } from '../context/CartContext';
import { ShieldCheck, Truck, RefreshCw } from 'lucide-react';

export const OrderSummary = ({ showCheckoutBtn = false, onCheckout }) => {
  const { subtotal, tax, shipping, total, cartItems } = useCart();

  return (
    <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 h-fit space-y-6">
      <h2 className="text-xl font-bold text-slate-900 dark:text-white">Order Summary</h2>
      
      <div className="space-y-3">
        <div className="flex justify-between text-slate-600 dark:text-slate-400">
          <span>Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex justify-between text-slate-600 dark:text-slate-400">
          <span>Estimated Tax (5%)</span>
          <span>{formatCurrency(tax)}</span>
        </div>
        <div className="flex justify-between text-slate-600 dark:text-slate-400">
          <span>Shipping</span>
          <span className={shipping === 0 ? 'text-emerald-500 font-bold' : ''}>
            {shipping === 0 ? 'FREE' : formatCurrency(shipping)}
          </span>
        </div>
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-between text-lg font-bold text-slate-900 dark:text-white">
          <span>Total</span>
          <span>{formatCurrency(total)}</span>
        </div>
      </div>

      {showCheckoutBtn && (
        <button
          onClick={onCheckout}
          disabled={cartItems.length === 0}
          className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-slate-800 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-200 dark:shadow-none"
        >
          Proceed to Checkout
        </button>
      )}

      <div className="space-y-4 pt-6 mt-6 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center space-x-3 text-xs text-slate-500 dark:text-slate-400">
          <Truck className="w-4 h-4" />
          <span>Free delivery on orders over $100</span>
        </div>
        <div className="flex items-center space-x-3 text-xs text-slate-500 dark:text-slate-400">
          <ShieldCheck className="w-4 h-4" />
          <span>Secure checkout & payment processing</span>
        </div>
        <div className="flex items-center space-x-3 text-xs text-slate-500 dark:text-slate-400">
          <RefreshCw className="w-4 h-4" />
          <span>30-day easy return policy</span>
        </div>
      </div>
    </div>
  );
};
