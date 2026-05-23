import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { RootState, removeFromWishlist, addToCart } from '../store';
import { formatPrice } from '../data';

export default function WishlistPage() {
  const dispatch = useDispatch();
  const { items } = useSelector((s: RootState) => s.wishlist);

  if (items.length === 0) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 py-20 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Heart size={64} className="mx-auto text-gray-300 dark:text-gray-600 mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Your wishlist is empty</h1>
          <p className="text-gray-400 mb-6">Save items you love to your wishlist.</p>
          <Link to="/products" className="btn-primary">Explore Products</Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-6">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6">My Wishlist ({items.length})</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 lg:gap-6">
        {items.map((item, i) => (
          <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="card card-hover group">
            <Link to={`/product/${item.id}`}>
              <div className="relative aspect-square overflow-hidden bg-gray-50 dark:bg-gray-800">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                {item.discount > 0 && <span className="absolute top-3 left-3 badge bg-red-500 text-white text-[10px]">-{item.discount}%</span>}
              </div>
            </Link>
            <div className="p-4">
              <p className="text-xs text-gray-400 font-medium">{item.brand}</p>
              <Link to={`/product/${item.id}`} className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-2 hover:text-blue-600 transition-colors">{item.name}</Link>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-lg font-bold text-gray-900 dark:text-white">{formatPrice(item.price)}</span>
                {item.discount > 0 && <span className="text-xs text-gray-400 line-through">{formatPrice(item.originalPrice)}</span>}
              </div>
              <div className="flex gap-2 mt-3">
                <button onClick={() => dispatch(addToCart({ ...item, quantity: 1 }))} className="flex-1 py-2 text-xs font-semibold text-white rounded-lg gradient-bg hover:opacity-90 transition-all flex items-center justify-center gap-1">
                  <ShoppingCart size={12} /> Add to Cart
                </button>
                <button onClick={() => dispatch(removeFromWishlist(item.id))} className="w-9 h-9 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-300 transition-all">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
