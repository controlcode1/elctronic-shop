import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { ShoppingBag, Heart, ShieldCheck } from 'lucide-react';

function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      
      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent mb-4">
              LuxeStore
            </h3>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm">
              Discover curated premium products designed for modern living. Quality, sustainability, and style in every pieces.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Customer Care</h4>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li><button className="hover:text-indigo-600">Shipping Info</button></li>
              <li><button className="hover:text-indigo-600">Returns & Exchanges</button></li>
              <li><button className="hover:text-indigo-600">FAQ</button></li>
              <li><button className="hover:text-indigo-600">Contact Us</button></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Newsletter</h4>
            <div className="flex space-x-2">
              <input 
                type="email" 
                placeholder="you@example.com"
                className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-600"
              />
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-indigo-700">
                Join
              </button>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:row justify-between items-center text-xs text-slate-400 space-y-4 md:space-y-0">
          <p>© 2026 LuxeStore. All rights reserved.</p>
          <div className="flex space-x-6">
            <button className="hover:text-slate-600">Privacy Policy</button>
            <button className="hover:text-slate-600">Terms of Service</button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
