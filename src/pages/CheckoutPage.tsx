import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { CreditCard, Lock, ChevronRight, Check, MapPin, Truck } from 'lucide-react';
import { RootState, clearCart, addOrder, login } from '../store';
import { formatPrice, demoUser } from '../data';

export default function CheckoutPage() {
  const dispatch = useDispatch();
  const { items, coupon } = useSelector((s: RootState) => s.cart);
  const { isAuthenticated } = useSelector((s: RootState) => s.auth);
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [processing, setProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const subtotal = items.reduce((a, b) => a + b.price * b.quantity, 0);
  const shipping = subtotal >= 99 ? 0 : 9.99;
  const couponDiscount = coupon ? coupon.discount : 0;
  const tax = (subtotal - couponDiscount) * 0.08;
  const total = subtotal - couponDiscount + shipping + tax;

  const handlePlaceOrder = () => {
    setProcessing(true);
    if (!isAuthenticated) dispatch(login(demoUser));
    setTimeout(() => {
      dispatch(addOrder({
        id: `ORD-${Date.now()}`,
        items,
        total,
        status: 'confirmed',
        date: new Date().toISOString().split('T')[0],
        address: demoUser.addresses[0],
        paymentMethod: paymentMethod === 'card' ? 'Visa •••• 4242' : paymentMethod === 'paypal' ? 'PayPal' : 'Stripe',
        trackingId: `NXC${Math.random().toString(36).substr(2, 10).toUpperCase()}`,
      }));
      dispatch(clearCart());
      setProcessing(false);
      setOrderComplete(true);
    }, 2000);
  };

  if (items.length === 0 && !orderComplete) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 py-20 text-center">
        <p className="text-6xl mb-4">🛒</p>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Your cart is empty</h1>
        <Link to="/products" className="btn-primary mt-4">Shop Now</Link>
      </div>
    );
  }

  if (orderComplete) {
    return (
      <div className="max-w-lg mx-auto px-6 py-20 text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 15 }}>
          <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6">
            <Check size={40} className="text-green-500" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Order Placed! 🎉</h1>
          <p className="text-gray-400 mb-8">Thank you for shopping with NexCart. You'll receive a confirmation email shortly.</p>
          <div className="flex gap-3 justify-center">
            <Link to="/orders" className="btn-primary">View Orders</Link>
            <Link to="/products" className="btn-secondary">Continue Shopping</Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-6">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6">Checkout</h1>

      {/* Steps */}
      <div className="flex items-center gap-2 mb-8 overflow-x-auto scrollbar-hide">
        {['Shipping', 'Payment', 'Review'].map((s, i) => (
          <div key={i} className="flex items-center gap-2 shrink-0">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${step > i + 1 ? 'bg-green-500 text-white' : step === i + 1 ? 'gradient-bg text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-500'}`}>
              {step > i + 1 ? <Check size={14} /> : i + 1}
            </div>
            <span className={`text-sm font-medium ${step >= i + 1 ? 'text-gray-900 dark:text-white' : 'text-gray-400'}`}>{s}</span>
            {i < 2 && <ChevronRight size={14} className="text-gray-300 mx-1" />}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="card p-6 space-y-5">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2"><MapPin size={18} /> Shipping Address</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="text-xs text-gray-500 mb-1 block">First Name</label><input defaultValue="Alex" className="input-field" /></div>
                <div><label className="text-xs text-gray-500 mb-1 block">Last Name</label><input defaultValue="Thompson" className="input-field" /></div>
                <div className="sm:col-span-2"><label className="text-xs text-gray-500 mb-1 block">Street Address</label><input defaultValue="123 Innovation Drive" className="input-field" /></div>
                <div><label className="text-xs text-gray-500 mb-1 block">City</label><input defaultValue="San Francisco" className="input-field" /></div>
                <div><label className="text-xs text-gray-500 mb-1 block">State</label><input defaultValue="CA" className="input-field" /></div>
                <div><label className="text-xs text-gray-500 mb-1 block">ZIP Code</label><input defaultValue="94102" className="input-field" /></div>
                <div><label className="text-xs text-gray-500 mb-1 block">Phone</label><input defaultValue="+1 (555) 123-4567" className="input-field" /></div>
              </div>
              <div className="flex gap-3 pt-2">
                <Link to="/cart" className="btn-secondary">Back to Cart</Link>
                <button onClick={() => setStep(2)} className="btn-primary">Continue to Payment</button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="card p-6 space-y-5">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2"><CreditCard size={18} /> Payment Method</h2>
              <div className="space-y-3">
                {[
                  { id: 'card', label: 'Credit/Debit Card', icon: '💳', desc: 'Visa, Mastercard, Amex' },
                  { id: 'paypal', label: 'PayPal', icon: '🅿️', desc: 'Pay with your PayPal account' },
                  { id: 'stripe', label: 'Stripe', icon: '⚡', desc: 'Secure payment via Stripe' },
                ].map(method => (
                  <button key={method.id} onClick={() => setPaymentMethod(method.id)}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${paymentMethod === method.id ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'}`}>
                    <span className="text-2xl">{method.icon}</span>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{method.label}</p>
                      <p className="text-xs text-gray-400">{method.desc}</p>
                    </div>
                    {paymentMethod === method.id && <Check size={18} className="text-blue-500 ml-auto" />}
                  </button>
                ))}
              </div>
              {paymentMethod === 'card' && (
                <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                  <div><label className="text-xs text-gray-500 mb-1 block">Card Number</label><input placeholder="4242 4242 4242 4242" className="input-field" /></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="text-xs text-gray-500 mb-1 block">Expiry</label><input placeholder="MM/YY" className="input-field" /></div>
                    <div><label className="text-xs text-gray-500 mb-1 block">CVC</label><input placeholder="123" className="input-field" /></div>
                  </div>
                </div>
              )}
              <div className="flex gap-3 pt-2">
                <button onClick={() => setStep(1)} className="btn-secondary">Back</button>
                <button onClick={() => setStep(3)} className="btn-primary">Review Order</button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
              <div className="card p-6">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Order Review</h2>
                <div className="space-y-4">
                  {items.map(item => (
                    <div key={item.id} className="flex items-center gap-4">
                      <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{item.name}</p>
                        <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-bold text-gray-900 dark:text-white">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="card p-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs text-gray-400 font-medium uppercase mb-2">Shipping to</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Alex Thompson</p>
                    <p className="text-sm text-gray-500">123 Innovation Drive<br />San Francisco, CA 94102</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium uppercase mb-2">Payment</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{paymentMethod === 'card' ? '💳 Visa •••• 4242' : paymentMethod === 'paypal' ? '🅿️ PayPal' : '⚡ Stripe'}</p>
                    <div className="flex items-center gap-1 text-green-500 text-xs mt-1"><Lock size={12} /> Secure & Encrypted</div>
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="btn-secondary">Back</button>
                <button onClick={handlePlaceOrder} disabled={processing} className="btn-primary flex-1 py-3.5">
                  {processing ? (
                    <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Processing...</span>
                  ) : (
                    <>Place Order — {formatPrice(total)}</>
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Summary Sidebar */}
        <div>
          <div className="card p-6 sticky top-24 space-y-4">
            <h3 className="text-base font-bold text-gray-900 dark:text-white">Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Items ({items.reduce((a, b) => a + b.quantity, 0)})</span><span className="text-gray-900 dark:text-white">{formatPrice(subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span className="text-gray-900 dark:text-white">{shipping === 0 ? <span className="text-green-500">FREE</span> : formatPrice(shipping)}</span></div>
              {couponDiscount > 0 && <div className="flex justify-between"><span className="text-blue-500">Coupon</span><span className="text-blue-500">-{formatPrice(couponDiscount)}</span></div>}
              <div className="flex justify-between"><span className="text-gray-500">Tax</span><span className="text-gray-900 dark:text-white">{formatPrice(tax)}</span></div>
              <hr className="border-gray-100 dark:border-gray-700" />
              <div className="flex justify-between text-base"><span className="font-bold text-gray-900 dark:text-white">Total</span><span className="font-extrabold gradient-text">{formatPrice(total)}</span></div>
            </div>
            <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-900/20 rounded-xl">
              <Truck size={16} className="text-green-500" />
              <span className="text-xs text-green-600 dark:text-green-400 font-medium">Estimated delivery: 3-5 business days</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
