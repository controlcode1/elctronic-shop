import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../components/Toast';
import { OrderSummary } from '../components/OrderSummary';
import { validateEmail, validateCardNumber, validateExpiry, validateCVV } from '../utils/validators';
import { CreditCard, Truck, Wallet, CheckCircle2, Loader2, Landmark } from 'lucide-react';

const Checkout = () => {
  const { cartItems, clearCart, total, subtotal, shipping, tax } = useCart();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    notes: '',
    paymentMethod: 'cod', // cod, card, paypal
    cardNumber: '',
    nameOnCard: '',
    expiry: '',
    cvv: ''
  });

  const [errors, setErrors] = useState({});

  if (cartItems.length === 0 && !loading) {
    return <Navigate to="/cart" />;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    
    if (formData.paymentMethod === 'card') {
      if (!validateCardNumber(formData.cardNumber)) newErrors.cardNumber = 'Invalid card number';
      if (!formData.nameOnCard.trim()) newErrors.nameOnCard = 'Name on card is required';
      if (!validateExpiry(formData.expiry)) newErrors.expiry = 'Invalid expiry (MM/YY)';
      if (!validateCVV(formData.cvv)) newErrors.cvv = 'Invalid CVV';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    // Simulate Payment
    await new Promise(resolve => setTimeout(resolve, 2000));

    const isSuccess = formData.paymentMethod === 'cod' || Math.random() > 0.1;

    setLoading(false);

    if (isSuccess) {
      const orderId = `ORD-2026-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
      const orderSummary = {
        orderId,
        items: cartItems,
        total,
        subtotal,
        shipping,
        tax,
        paymentMethod: formData.paymentMethod.toUpperCase(),
        shippingAddress: `${formData.fullName}, ${formData.address}, ${formData.city}`
      };
      
      localStorage.setItem('lastOrder', JSON.stringify(orderSummary));
      clearCart();
      addToast('Order placed successfully!', 'success');
      navigate('/success');
    } else {
      addToast('Payment failed. Please check your card details or try another method.', 'error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-8">Checkout</h1>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          {/* Shipping Section */}
          <section className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center space-x-3 mb-6">
              <Truck className="w-5 h-5 text-indigo-600" />
              <h2 className="text-xl font-bold">Shipping Information</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Full Name</label>
                <input
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={`w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-3 outline-none focus:ring-2 ${errors.fullName ? 'ring-2 ring-rose-500' : 'focus:ring-indigo-600'}`}
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Phone Number</label>
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-600"
                  placeholder="+1 234 567 890"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">City</label>
                <input
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className={`w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-3 outline-none focus:ring-2 ${errors.city ? 'ring-2 ring-rose-500' : 'focus:ring-indigo-600'}`}
                  placeholder="New York"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Detailed Address</label>
                <input
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className={`w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-3 outline-none focus:ring-2 ${errors.address ? 'ring-2 ring-rose-500' : 'focus:ring-indigo-600'}`}
                  placeholder="St. Avenue, House #123"
                />
              </div>
            </div>
          </section>

          {/* Payment Section */}
          <section className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center space-x-3 mb-6">
              <Wallet className="w-5 h-5 text-indigo-600" />
              <h2 className="text-xl font-bold">Payment Method</h2>
            </div>

            <div className="space-y-4">
              <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${formData.paymentMethod === 'cod' ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/20' : 'border-slate-100 dark:border-slate-800'}`}>
                <input 
                  type="radio" 
                  name="paymentMethod" 
                  value="cod" 
                  checked={formData.paymentMethod === 'cod'}
                  onChange={handleChange}
                  className="hidden"
                />
                <div className={`w-5 h-5 rounded-full border-2 mr-4 flex items-center justify-center ${formData.paymentMethod === 'cod' ? 'border-indigo-600' : 'border-slate-300'}`}>
                  {formData.paymentMethod === 'cod' && <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full" />}
                </div>
                <div className="flex-1">
                  <p className="font-bold flex items-center">
                    <Truck className="w-4 h-4 mr-2" />
                    Cash on Delivery
                  </p>
                  <p className="text-xs text-slate-500">Pay when you receive your package</p>
                </div>
              </label>

              <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${formData.paymentMethod === 'card' ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/20' : 'border-slate-100 dark:border-slate-800'}`}>
                <input 
                  type="radio" 
                  name="paymentMethod" 
                  value="card" 
                  checked={formData.paymentMethod === 'card'}
                  onChange={handleChange}
                  className="hidden"
                />
                <div className={`w-5 h-5 rounded-full border-2 mr-4 flex items-center justify-center ${formData.paymentMethod === 'card' ? 'border-indigo-600' : 'border-slate-300'}`}>
                  {formData.paymentMethod === 'card' && <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full" />}
                </div>
                <div className="flex-1">
                  <p className="font-bold flex items-center">
                    <CreditCard className="w-4 h-4 mr-2" />
                    Credit / Debit Card
                  </p>
                  <p className="text-xs text-slate-500">Fast and secure payment with SSL encryption</p>
                </div>
              </label>

              {formData.paymentMethod === 'card' && (
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl animate-in fade-in zoom-in duration-300">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-500 mb-2">Card Number</label>
                      <input
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleChange}
                        className={`w-full bg-white dark:bg-slate-900 border-none rounded-lg px-4 py-2 outline-none focus:ring-2 ${errors.cardNumber ? 'ring-2 ring-rose-500' : 'focus:ring-indigo-600'}`}
                        placeholder="0000 0000 0000 0000"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-2">Expiry Date</label>
                      <input
                        name="expiry"
                        value={formData.expiry}
                        onChange={handleChange}
                        className={`w-full bg-white dark:bg-slate-900 border-none rounded-lg px-4 py-2 outline-none focus:ring-2 ${errors.expiry ? 'ring-2 ring-rose-500' : 'focus:ring-indigo-600'}`}
                        placeholder="MM / YY"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-2">CVV</label>
                      <input
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleChange}
                        className={`w-full bg-white dark:bg-slate-900 border-none rounded-lg px-4 py-2 outline-none focus:ring-2 ${errors.cvv ? 'ring-2 ring-rose-500' : 'focus:ring-indigo-600'}`}
                        placeholder="123"
                      />
                    </div>
                 </div>
              )}

              <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${formData.paymentMethod === 'paypal' ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/20' : 'border-slate-100 dark:border-slate-800'}`}>
                <input 
                  type="radio" 
                  name="paymentMethod" 
                  value="paypal" 
                  checked={formData.paymentMethod === 'paypal'}
                  onChange={handleChange}
                  className="hidden"
                />
                <div className={`w-5 h-5 rounded-full border-2 mr-4 flex items-center justify-center ${formData.paymentMethod === 'paypal' ? 'border-indigo-600' : 'border-slate-300'}`}>
                  {formData.paymentMethod === 'paypal' && <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full" />}
                </div>
                <div className="flex-1">
                  <p className="font-bold flex items-center">
                    <Landmark className="w-4 h-4 mr-2" />
                    PayPal
                  </p>
                  <p className="text-xs text-slate-500">You will be redirected to PayPal's external site</p>
                </div>
              </label>

              {formData.paymentMethod === 'paypal' && (
                <div className="mt-4 p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 rounded-xl text-amber-800 dark:text-amber-400 text-sm">
                  <p className="flex items-center font-bold mb-1">
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    PayPal Checkout Simulation
                  </p>
                  <p>Click "Place Order" to simulate the redirection and payment process.</p>
                </div>
              )}
            </div>
          </section>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <OrderSummary />
          
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-700 text-white font-black uppercase tracking-widest rounded-xl transition-all shadow-xl disabled:opacity-50 flex items-center justify-center space-x-3"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5" />
                <span>Place Order</span>
              </>
            )}
          </button>
          
          <p className="text-[10px] text-center text-slate-400 uppercase tracking-widest leading-loose">
            By placing an order, you agree to our <br />
            Terms of Service and Privacy Policy.
          </p>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
