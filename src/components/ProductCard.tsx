import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star, Zap } from 'lucide-react';
import { Product, RootState, addToCart, toggleWishlist } from '../store';
import { formatPrice } from '../data';

interface Props {
  product: Product;
  index?: number;
  variant?: 'default' | 'compact' | 'horizontal';
}

export function ProductCard({ product, index = 0, variant = 'default' }: Props) {
  const dispatch = useDispatch();
  const wishlist = useSelector((s: RootState) => s.wishlist.items);
  const isWished = wishlist.some(w => w.id === product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart({ ...product, quantity: 1 }));
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(product));
  };

  if (variant === 'horizontal') {
    return (
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }}>
        <Link to={`/product/${product.id}`} className="card card-hover flex gap-4 p-4">
          <img src={product.image} alt={product.name} className="w-24 h-24 rounded-xl object-cover shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{product.name}</p>
            <div className="flex items-center gap-1 mt-1">
              <Star size={12} className="fill-amber-400 text-amber-400" />
              <span className="text-xs text-gray-500">{product.rating} ({product.reviewCount})</span>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-lg font-bold text-gray-900 dark:text-white">{formatPrice(product.price)}</span>
              {product.discount > 0 && <span className="text-xs text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>}
            </div>
          </div>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="group"
    >
      <Link to={`/product/${product.id}`} className="card card-hover block">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-gray-50 dark:bg-gray-800">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.discount > 0 && (
              <span className="badge bg-red-500 text-white text-[10px]">-{product.discount}%</span>
            )}
            {product.isFlashSale && (
              <span className="badge bg-amber-500 text-white text-[10px] flex items-center gap-0.5"><Zap size={10} /> Flash</span>
            )}
            {product.isTrending && (
              <span className="badge bg-blue-500 text-white text-[10px]">Trending</span>
            )}
          </div>

          {/* Actions overlay */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
            <button
              onClick={handleToggleWishlist}
              className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-lg transition-all ${isWished ? 'bg-red-500 text-white' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-red-50 hover:text-red-500'}`}
            >
              <Heart size={16} className={isWished ? 'fill-current' : ''} />
            </button>
            <button
              onClick={handleAddToCart}
              className="w-9 h-9 rounded-xl bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 flex items-center justify-center shadow-lg hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-900/30 transition-all"
            >
              <ShoppingCart size={16} />
            </button>
          </div>

          {/* Quick view bar */}
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
            <button
              onClick={handleAddToCart}
              className="w-full py-2 text-xs font-semibold text-white bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-all flex items-center justify-center gap-1.5"
            >
              <ShoppingCart size={13} /> Add to Cart
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">{product.brand}</p>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-2 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center gap-1 mb-2">
            <div className="flex">
              {[1,2,3,4,5].map(s => (
                <Star key={s} size={12} className={s <= Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-200 dark:text-gray-600'} />
              ))}
            </div>
            <span className="text-xs text-gray-400 ml-1">{product.rating}</span>
            <span className="text-xs text-gray-300 dark:text-gray-600">({product.reviewCount.toLocaleString()})</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-gray-900 dark:text-white">{formatPrice(product.price)}</span>
            {product.discount > 0 && (
              <span className="text-sm text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
          {product.colors && product.colors.length > 0 && (
            <div className="flex items-center gap-1.5 mt-2">
              <span className="text-[10px] text-gray-400">{product.colors.length} colors</span>
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
