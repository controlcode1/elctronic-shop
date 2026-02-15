import React from 'react';
import { Link } from 'react-router-dom';
import { Home, HelpCircle } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-24 text-center">
      <div className="w-24 h-24 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-8">
        <HelpCircle className="w-12 h-12 text-indigo-600" />
      </div>
      <h1 className="text-6xl font-black text-slate-900 dark:text-white mb-4">404</h1>
      <h2 className="text-2xl font-bold text-slate-700 dark:text-slate-300 mb-6">Page Not Found</h2>
      <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-sm mx-auto">
        The page you're looking for doesn't exist or has been moved. Let's get you back on track.
      </p>
      <Link 
        to="/" 
        className="inline-flex items-center space-x-2 px-8 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 dark:shadow-none"
      >
        <Home className="w-5 h-5" />
        <span>Back to Home</span>
      </Link>
    </div>
  );
};

export default NotFound;
