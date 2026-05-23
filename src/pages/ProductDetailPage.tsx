import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { Star, Heart, ShoppingCart, Minus, Plus, Truck, Shield, RotateCcw, ChevronRight, Check, Zap } from 'lucide-react';
import { products, reviews as allReviews, formatPrice } from '../data';
import { RootState, addToCart, toggleWishlist, addRecentlyViewed } from '../store';
import { ProductCard } from '../components/ProductCard';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const product = products.find(p => p.id === id);
  const wishlist = useSelector((s: RootState) => s.wishlist.items);
  const isWished = product ? wishlist.some(w => w.id === product.id) : false;
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [activeTab, setActiveTab] = useState<'description' | 'reviews' | 'specs'>('description');

  useEffect(() => {
    if (product) dispatch(addRecentlyViewed(product));
    window.scrollTo(0, 0);
  }, [id, product]);

  if (!product) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 py-20 text-center">
        <p className="text-6xl mb-4">😕</p>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Product Not Found</h1>
        <p className="text-gray-400 mb-6">The product you're looking for doesn't exist.</p>
        <Link to="/products" className="btn-primary">Browse Products</Link>
      </div>
    );
  }

  const productReviews = allReviews.filter(r => r.productId === product.id);
  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    dispatch(addToCart({
      ...product,
      quantity,
      selectedColor: product.colors?.[selectedColor],
      selectedSize: product.sizes?.[selectedSize],
    }));
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6 overflow-x-auto scrollbar-hide">
        <Link to="/" className="hover:text-gray-600 dark:hover:text-gray-200 transition-colors shrink-0">Home</Link>
        <ChevronRight size={14} />
        <Link to="/products" className="hover:text-gray-600 dark:hover:text-gray-200 transition-colors shrink-0">Products</Link>
        <ChevronRight size={14} />
        <Link to={`/products?category=${product.category}`} className="hover:text-gray-600 dark:hover:text-gray-200 transition-colors shrink-0 capitalize">{product.category}</Link>
        <ChevronRight size={14} />
        <span className="text-gray-600 dark:text-gray-300 truncate">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Images */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-50 dark:bg-gray-800">
            <img src={product.images[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
            {product.isFlashSale && (
              <div className="absolute top-4 left-4 badge bg-red-500 text-white flex items-center gap-1"><Zap size={12} /> Flash Sale</div>
            )}
            {product.discount > 0 && (
              <div className="absolute top-4 right-4 badge bg-green-500 text-white">-{product.discount}% OFF</div>
            )}
          </div>
          <div className="flex gap-3 overflow-x-auto scrollbar-hide">
            {product.images.map((img, i) => (
              <button key={i} onClick={() => setSelectedImage(i)}
                className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${i === selectedImage ? 'border-blue-500 shadow-lg' : 'border-gray-200 dark:border-gray-700'}`}>
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </motion.div>

        {/* Product Info */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
          <div>
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-1">{product.brand}</p>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3">{product.name}</h1>
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(s => <Star key={s} size={16} className={s <= Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-200 dark:text-gray-600'} />)}
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-200 ml-1">{product.rating}</span>
              </div>
              <span className="text-sm text-gray-400">({product.reviewCount.toLocaleString()} reviews)</span>
              <span className="text-sm text-gray-400">|</span>
              <span className={`text-sm font-medium ${product.inStock ? 'text-green-500' : 'text-red-500'}`}>
                {product.inStock ? `In Stock (${product.stockCount} left)` : 'Out of Stock'}
              </span>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">{formatPrice(product.price)}</span>
            {product.discount > 0 && (
              <>
                <span className="text-lg text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
                <span className="badge bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">Save {formatPrice(product.originalPrice - product.price)}</span>
              </>
            )}
          </div>

          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{product.description}</p>

          {/* Colors */}
          {product.colors && product.colors.length > 0 && (
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Color: <span className="font-normal text-gray-500">{product.colors[selectedColor]}</span></p>
              <div className="flex gap-2">
                {product.colors.map((color, i) => (
                  <button key={i} onClick={() => setSelectedColor(i)}
                    className={`px-4 py-2 text-sm rounded-xl border-2 transition-all ${i === selectedColor ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-medium' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-gray-300'}`}>
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Sizes */}
          {product.sizes && product.sizes.length > 0 && (
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Size: <span className="font-normal text-gray-500">{product.sizes[selectedSize]}</span></p>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map((size, i) => (
                  <button key={i} onClick={() => setSelectedSize(i)}
                    className={`w-12 h-12 text-sm rounded-xl border-2 flex items-center justify-center transition-all ${i === selectedSize ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-bold' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-gray-300'}`}>
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div>
            <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Quantity</p>
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-xl">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"><Minus size={16} /></button>
                <span className="w-12 text-center text-sm font-semibold text-gray-900 dark:text-white">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"><Plus size={16} /></button>
              </div>
              <span className="text-sm text-gray-400">Total: <span className="font-bold text-gray-900 dark:text-white">{formatPrice(product.price * quantity)}</span></span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button onClick={handleAddToCart} className="btn-primary flex-1 py-3.5"><ShoppingCart size={18} /> Add to Cart</button>
            <button onClick={() => { handleAddToCart(); navigate('/checkout'); }} className="flex-1 py-3.5 text-sm font-semibold text-white rounded-xl gradient-bg-warm shadow-lg shadow-orange-500/25 hover:opacity-90 transition-all active:scale-[0.98]">Buy Now</button>
            <button onClick={() => dispatch(toggleWishlist(product))}
              className={`w-14 h-14 rounded-xl border-2 flex items-center justify-center transition-all shrink-0 ${isWished ? 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-500' : 'border-gray-200 dark:border-gray-700 text-gray-400 hover:text-red-500 hover:border-red-300'}`}>
              <Heart size={20} className={isWished ? 'fill-current' : ''} />
            </button>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 py-4 border-y border-gray-100 dark:border-gray-800">
            {[
              { icon: <Truck size={18} />, text: 'Free Shipping' },
              { icon: <RotateCcw size={18} />, text: '30-Day Returns' },
              { icon: <Shield size={18} />, text: 'Warranty' },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5 text-center">
                <span className="text-blue-500">{item.icon}</span>
                <span className="text-xs font-medium text-gray-500">{item.text}</span>
              </div>
            ))}
          </div>

          {/* Seller info */}
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
            <div>
              <p className="text-xs text-gray-400 mb-0.5">Sold by</p>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">{product.seller}</p>
            </div>
            <div className="flex items-center gap-1 text-green-500">
              <Check size={14} /> <span className="text-xs font-medium">Verified Seller</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tabs */}
      <div className="mt-12">
        <div className="flex border-b border-gray-200 dark:border-gray-700 gap-8 overflow-x-auto scrollbar-hide">
          {(['description', 'reviews', 'specs'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-semibold transition-colors capitalize shrink-0 ${activeTab === tab ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'}`}>
              {tab === 'reviews' ? `Reviews (${productReviews.length})` : tab}
            </button>
          ))}
        </div>
        <div className="py-8">
          {activeTab === 'description' && (
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{product.description}</p>
              <h3 className="text-base font-bold text-gray-900 dark:text-white">Key Features</h3>
              <ul className="grid sm:grid-cols-2 gap-2">
                {product.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300"><Check size={14} className="text-green-500 shrink-0" /> {f}</li>
                ))}
              </ul>
            </div>
          )}
          {activeTab === 'reviews' && (
            <div className="max-w-3xl space-y-4">
              {productReviews.length === 0 ? (
                <p className="text-sm text-gray-400">No reviews yet. Be the first to review!</p>
              ) : productReviews.map(r => (
                <div key={r.id} className="card p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{r.avatar}</span>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{r.user}</p>
                      <div className="flex items-center gap-1">
                        {[1,2,3,4,5].map(s => <Star key={s} size={12} className={s <= r.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'} />)}
                        <span className="text-xs text-gray-400 ml-1">{r.date}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{r.comment}</p>
                </div>
              ))}
            </div>
          )}
          {activeTab === 'specs' && (
            <div className="max-w-3xl">
              <table className="w-full text-sm">
                <tbody>
                  {[
                    ['Brand', product.brand],
                    ['Category', product.category],
                    ['Subcategory', product.subcategory],
                    ['Rating', `${product.rating}/5`],
                    ['Reviews', product.reviewCount.toLocaleString()],
                    ['Seller', product.seller],
                    ...product.features.map((f, i) => [`Feature ${i + 1}`, f]),
                  ].map(([label, value], i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800/50' : ''}>
                      <td className="px-4 py-3 font-medium text-gray-500">{label}</td>
                      <td className="px-4 py-3 text-gray-900 dark:text-white">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">You May Also Like</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {relatedProducts.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </section>
      )}
    </div>
  );
}
