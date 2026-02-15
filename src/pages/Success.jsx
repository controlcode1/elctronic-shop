import React, { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { CheckCircle, Package, ArrowRight, ShoppingBag, MapPin, CreditCard } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';

const Success = () => {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const savedOrder = localStorage.getItem('lastOrder');
    if (savedOrder) {
      setOrder(JSON.parse(savedOrder));
    }
  }, []);

  if (!order) return <Navigate to="/" />;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 sm:py-20 animate-in fade-in slide-in-from-bottom duration-700">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl shadow-indigo-100 dark:shadow-none">
        
        {/* Confetti-like header */}
        <div className="bg-indigo-600 p-8 sm:p-12 text-center text-white">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-black mb-2 uppercase tracking-tight">Order Confirmed!</h1>
          <p className="text-indigo-100 font-medium">Thank you for your purchase. We're processing your order now.</p>
        </div>

        <div className="p-8 sm:p-12 space-y-10">
          {/* Order Info Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-10 border-b border-slate-100 dark:border-slate-800">
            <div>
              <p className="text-[10px] font-black uppercase text-slate-400 mb-1 tracking-widest">Order ID</p>
              <p className="font-bold text-slate-900 dark:text-white truncate">{order.orderId}</p>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase text-slate-400 mb-1 tracking-widest">Date</p>
              <p className="font-bold text-slate-900 dark:text-white">{new Date().toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase text-slate-400 mb-1 tracking-widest">Method</p>
              <p className="font-bold text-slate-900 dark:text-white">{order.paymentMethod}</p>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase text-slate-400 mb-1 tracking-widest">Total</p>
              <p className="font-bold text-indigo-600">{formatCurrency(order.total)}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Delivery Info */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-indigo-600" />
                <h3 className="text-lg font-bold">Shipping Address</h3>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                  {order.shippingAddress}
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <Package className="w-5 h-5 text-indigo-600" />
                <h3 className="text-lg font-bold">Delivery Estimate</h3>
              </div>
              <p className="text-sm font-bold text-slate-500">Expected: 3-5 Business Days</p>
            </div>

            {/* Item Summary */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3 text-slate-900 dark:text-white">
                <ShoppingBag className="w-5 h-5 text-indigo-600" />
                <h3 className="text-lg font-bold">Order Summary</h3>
              </div>
              <div className="space-y-3">
                {order.items.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-slate-500">{item.qty}x {item.title}</span>
                    <span className="font-bold">{formatCurrency(item.price * item.qty)}</span>
                  </div>
                ))}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between font-black text-lg">
                  <span>Total Paid</span>
                  <span className="text-indigo-600">{formatCurrency(order.total)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <Link 
              to="/" 
              className="flex-1 bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 text-white py-4 rounded-xl font-bold flex items-center justify-center space-x-3 transition-all"
            >
              <span>Continue Shopping</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Success;
