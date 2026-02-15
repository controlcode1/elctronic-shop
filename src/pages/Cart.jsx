import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, XCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CartItem } from '../components/CartItem';
import { OrderSummary } from '../components/OrderSummary';

const Cart = () => {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="w-10 h-10 text-slate-300" />
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">Your cart is empty</h2>
        <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-sm">
          Looks like you haven't added anything to your cart yet. Explore our premium collection and find something you'll love.
        </p>
        <Link 
          to="/" 
          className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 dark:shadow-none"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">Shopping Cart</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-8">
        You have {cartItems.length} items in your bag
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Items List */}
        <div className="lg:col-span-2 space-y-2">
          <div className="flex justify-between items-center pb-4 border-b border-slate-200 dark:border-slate-800">
             <span className="text-xs font-black uppercase tracking-widest text-slate-400">Products</span>
             <button 
              onClick={clearCart}
              className="text-xs font-bold text-rose-500 hover:text-rose-600 flex items-center space-x-1"
             >
                <XCircle className="w-3.5 h-3.5" />
                <span>Clear Cart</span>
             </button>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {cartItems.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
          
          <div className="pt-8">
            <Link to="/" className="inline-flex items-center text-sm font-bold text-indigo-600 hover:underline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Continue Shopping
            </Link>
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <OrderSummary 
            showCheckoutBtn 
            onCheckout={() => navigate('/checkout')} 
          />
        </div>
      </div>
    </div>
  );
};

export default Cart;
