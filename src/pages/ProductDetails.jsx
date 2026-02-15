import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Star, ShoppingBag, ShieldCheck, Truck, RefreshCw, ChevronRight } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useToast } from '../components/Toast';
import { QuantityPicker } from '../components/QuantityPicker';
import { formatCurrency } from '../utils/formatCurrency';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { addToast } = useToast();
  
  const product = products.find(p => p.id === parseInt(id));
  const [qty, setQty] = useState(1);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
        <Link to="/" className="text-indigo-600 hover:underline flex items-center justify-center">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, qty);
    addToast(`${qty}x ${product.title} added to cart!`, 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-slate-400 mb-8">
        <Link to="/" className="hover:text-indigo-600 transition-colors">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-slate-600 dark:text-slate-200">{product.category}</span>
        <ChevronRight className="w-3 h-3 hidden sm:block" />
        <span className="truncate hidden sm:block">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Gallery */}
        <div className="space-y-4">
          <div className="aspect-square rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
          </div>
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </button>
        </div>

        {/* Content */}
        <div className="flex flex-col">
          <div className="space-y-6 flex-1">
            <div>
              <span className="inline-block px-3 py-1 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold rounded-full mb-3 uppercase tracking-wider">
                {product.category}
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
                {product.title}
              </h1>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating.rate) ? 'fill-current' : ''}`} />
                ))}
              </div>
              <span className="text-sm font-bold border-l border-slate-200 dark:border-slate-800 pl-4 text-slate-500 dark:text-slate-400">
                {product.rating.rate} ({product.rating.count} reviews)
              </span>
            </div>

            <p className="text-4xl font-extrabold text-slate-900 dark:text-white">
              {formatCurrency(product.price)}
            </p>

            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
              {product.description}
            </p>

            <div className="pt-6 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                <div className="flex flex-col space-y-2">
                  <span className="text-xs font-black uppercase tracking-widest text-slate-500">Quantity</span>
                  <QuantityPicker value={qty} onChange={setQty} />
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className="w-full sm:max-w-xs py-4 bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-700 text-white font-bold rounded-xl transition-all flex items-center justify-center space-x-3 shadow-xl"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12 mt-12 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-indigo-50 dark:bg-indigo-950/30 rounded-lg text-indigo-600 dark:text-indigo-400">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold">Fast Delivery</h4>
                <p className="text-xs text-slate-500">2-4 business days</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-indigo-50 dark:bg-indigo-950/30 rounded-lg text-indigo-600 dark:text-indigo-400">
                <RefreshCw className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold">30-Day Return</h4>
                <p className="text-xs text-slate-500">Hassle free returns</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-indigo-50 dark:bg-indigo-950/30 rounded-lg text-indigo-600 dark:text-indigo-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold">Premium Quality</h4>
                <p className="text-xs text-slate-500">Certified products</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
