import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { Minus, Plus, Trash2, ShoppingBag, Tag, ArrowRight, Shield, Truck, RotateCcw } from 'lucide-react';
import { RootState, updateQuantity, removeFromCart, clearCart, applyCoupon, removeCoupon } from '../store';
import { formatPrice, coupons } from '../data';

export default function CartPage() {
  const dispatch = useDispatch();
  const { items, coupon } = useSelector((s: RootState) => s.cart);
  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');

  const subtotal = items.reduce((a, b) => a + b.price * b.quantity, 0);
  const savings = items.reduce((a, b) => a + (b.originalPrice - b.price) * b.quantity, 0);
  const shipping = subtotal >= 99 ? 0 : 9.99;
  const couponDiscount = coupon ? (coupon.discount > 1 ? coupon.discount : subtotal * coupon.discount / 100) : 0;
  const tax = (subtotal - couponDiscount) * 0.08;
  const total = subtotal - couponDiscount + shipping + tax;

  const handleApplyCoupon = () => {
    const found = coupons.find(c => c.code.toLowerCase() === couponCode.toLowerCase());
    if (found) {
      if (subtotal < found.minOrder) {
        setCouponError(`Minimum order of ${formatPrice(found.minOrder)} required`);
      } else {
        dispatch(applyCoupon({ code: found.code, discount: found.type === 'percentage' ? found.discount : found.discount }));
        setCouponError('');
        setCouponCode('');
      }
    } else {
      setCouponError('Invalid coupon code');
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 py-20 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <ShoppingBag size={64} className="mx-auto text-gray-300 dark:text-gray-600 mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Your cart is empty</h1>
          <p className="text-gray-400 mb-6">Looks like you haven't added anything yet.</p>
          <Link to="/products" className="btn-primary">Continue Shopping</Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Shopping Cart ({items.length})</h1>
        <button onClick={() => dispatch(clearCart())} className="text-sm text-red-500 hover:text-red-600 font-medium transition-colors">Clear Cart</button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence>
            {items.map(item => (
              <motion.div key={item.id} layout exit={{ opacity: 0, x: -100 }} className="card p-4 sm:p-6">
                <div className="flex gap-4">
                  <Link to={`/product/${item.id}`}>
                    <img src={item.image} alt={item.name} className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl object-cover shrink-0" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs text-gray-400 font-medium">{item.brand}</p>
                        <Link to={`/product/${item.id}`} className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors line-clamp-2">{item.name}</Link>
                        {item.selectedColor && <p className="text-xs text-gray-400 mt-1">Color: {item.selectedColor}</p>}
                        {item.selectedSize && <p className="text-xs text-gray-400">Size: {item.selectedSize}</p>}
                      </div>
                      <button onClick={() => dispatch(removeFromCart(item.id))} className="p-2 text-gray-400 hover:text-red-500 transition-colors shrink-0">
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-lg">
                        <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))} className="p-2 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"><Minus size={14} /></button>
                        <span className="w-10 text-center text-sm font-semibold text-gray-900 dark:text-white">{item.quantity}</span>
                        <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))} className="p-2 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"><Plus size={14} /></button>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatPrice(item.price * item.quantity)}</p>
                        {item.discount > 0 && <p className="text-xs text-gray-400 line-through">{formatPrice(item.originalPrice * item.quantity)}</p>}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-24 space-y-5">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span className="font-medium text-gray-900 dark:text-white">{formatPrice(subtotal)}</span></div>
              {savings > 0 && <div className="flex justify-between"><span className="text-green-500">You Save</span><span className="font-medium text-green-500">-{formatPrice(savings)}</span></div>}
              <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span className="font-medium text-gray-900 dark:text-white">{shipping === 0 ? <span className="text-green-500">FREE</span> : formatPrice(shipping)}</span></div>
              {coupon && <div className="flex justify-between"><span className="text-blue-500">Coupon ({coupon.code})</span><span className="font-medium text-blue-500">-{formatPrice(couponDiscount)}</span></div>}
              <div className="flex justify-between"><span className="text-gray-500">Estimated Tax</span><span className="font-medium text-gray-900 dark:text-white">{formatPrice(tax)}</span></div>
              <hr className="border-gray-100 dark:border-gray-700" />
              <div className="flex justify-between text-base"><span className="font-bold text-gray-900 dark:text-white">Total</span><span className="font-extrabold text-gray-900 dark:text-white">{formatPrice(total)}</span></div>
            </div>

            {/* Coupon */}
            <div>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input value={couponCode} onChange={e => { setCouponCode(e.target.value); setCouponError(''); }} placeholder="Coupon code" className="input-field pl-9 py-2.5 text-sm" />
                </div>
                <button onClick={handleApplyCoupon} className="px-4 py-2.5 text-sm font-semibold text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">Apply</button>
              </div>
              {couponError && <p className="text-xs text-red-500 mt-1">{couponError}</p>}
              {coupon && (
                <div className="flex items-center justify-between mt-2 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">✓ {coupon.code} applied</span>
                  <button onClick={() => dispatch(removeCoupon())} className="text-xs text-red-500">Remove</button>
                </div>
              )}
              <p className="text-[10px] text-gray-400 mt-2">Try: WELCOME20, FLASH50, SUMMER15</p>
            </div>

            <Link to="/checkout" className="btn-primary w-full py-3.5 text-center">
              Proceed to Checkout <ArrowRight size={16} />
            </Link>

            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-gray-100 dark:border-gray-700">
              {[
                { icon: <Shield size={14} />, text: 'Secure' },
                { icon: <Truck size={14} />, text: 'Fast Ship' },
                { icon: <RotateCcw size={14} />, text: 'Returns' },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center gap-1 text-center">
                  <span className="text-gray-400">{item.icon}</span>
                  <span className="text-[10px] text-gray-400 font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
