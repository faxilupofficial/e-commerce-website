import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, toggleTheme, removeFromCart, setMobileMenu } from '../store';
import { ShoppingCart, Heart, User, Search, Menu, X, Sun, Moon, Bell, Package, ChevronDown, Headphones, Truck, Shield, RotateCcw, CreditCard, ArrowRight, Trash2 } from 'lucide-react';
import { categories, formatPrice } from '../data';
import { products } from '../data';

export function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { items: cartItems } = useSelector((s: RootState) => s.cart);
  const { items: wishlistItems } = useSelector((s: RootState) => s.wishlist);
  const { isAuthenticated, notifications } = useSelector((s: RootState) => s.auth);
  const { mode } = useSelector((s: RootState) => s.theme);
  const { mobileMenuOpen } = useSelector((s: RootState) => s.ui);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [showCatMenu, setShowCatMenu] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const cartRef = useRef<HTMLDivElement>(null);

  const unreadNotifs = notifications.filter(n => !n.read).length;
  const cartCount = cartItems.reduce((a, b) => a + b.quantity, 0);
  const cartTotal = cartItems.reduce((a, b) => a + b.price * b.quantity, 0);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    dispatch(setMobileMenu(false));
    setShowCart(false);
  }, [location.pathname]);

  const filteredProducts = searchQuery.length > 1
    ? products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 6)
    : [];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setSearchFocused(false);
    }
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gray-900 dark:bg-black text-gray-300 text-xs py-1.5 hidden lg:block">
        <div className="max-w-[1440px] mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5"><Truck size={13} /> Free shipping on orders $99+</span>
            <span className="flex items-center gap-1.5"><RotateCcw size={13} /> 30-day easy returns</span>
          </div>
          <div className="flex items-center gap-6">
            <Link to="/seller" className="hover:text-white transition-colors">Sell on NexCart</Link>
            <Link to="/admin" className="hover:text-white transition-colors">Admin</Link>
            <button onClick={() => dispatch(toggleTheme())} className="flex items-center gap-1.5 hover:text-white transition-colors">
              {mode === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
              {mode === 'dark' ? 'Light' : 'Dark'} Mode
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'glass shadow-premium' : 'bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800'}`}>
        <div className="max-w-[1440px] mx-auto px-4 lg:px-6">
          <div className="flex items-center h-16 lg:h-[72px] gap-4">
            {/* Mobile Menu */}
            <button onClick={() => dispatch(setMobileMenu(!mobileMenuOpen))} className="lg:hidden p-2 -ml-2 text-gray-700 dark:text-gray-200">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <div className="w-9 h-9 rounded-xl gradient-bg flex items-center justify-center">
                <span className="text-white font-black text-lg">N</span>
              </div>
              <span className="text-xl font-extrabold tracking-tight text-gray-900 dark:text-white hidden sm:block">
                Nex<span className="gradient-text">Cart</span>
              </span>
            </Link>

            {/* Categories Dropdown - Desktop */}
            <div className="relative hidden lg:block">
              <button
                onClick={() => setShowCatMenu(!showCatMenu)}
                onBlur={() => setTimeout(() => setShowCatMenu(false), 200)}
                className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <Menu size={16} /> Categories <ChevronDown size={14} />
              </button>
              <AnimatePresence>
                {showCatMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute top-full left-0 mt-1 w-64 bg-white dark:bg-gray-800 rounded-2xl shadow-premium-lg border border-gray-100 dark:border-gray-700 overflow-hidden z-50"
                  >
                    {categories.map(cat => (
                      <Link
                        key={cat.id}
                        to={`/products?category=${cat.id}`}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                      >
                        <span className="text-xl">{cat.icon}</span>
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{cat.name}</p>
                          <p className="text-xs text-gray-400">{cat.count.toLocaleString()} products</p>
                        </div>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Search Bar */}
            <div ref={searchRef} className="flex-1 max-w-2xl relative">
              <form onSubmit={handleSearch}>
                <div className={`relative transition-all duration-200 ${searchFocused ? 'scale-[1.02]' : ''}`}>
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
                    placeholder="Search products, brands, categories..."
                    className="w-full pl-11 pr-4 py-2.5 text-sm rounded-xl bg-gray-100 dark:bg-gray-800 border border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 outline-none transition-all"
                  />
                </div>
              </form>
              <AnimatePresence>
                {searchFocused && filteredProducts.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 rounded-2xl shadow-premium-lg border border-gray-100 dark:border-gray-700 overflow-hidden z-50"
                  >
                    {filteredProducts.map(p => (
                      <button
                        key={p.id}
                        onClick={() => { navigate(`/product/${p.id}`); setSearchQuery(''); }}
                        className="flex items-center gap-3 w-full px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors text-left"
                      >
                        <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{p.name}</p>
                          <p className="text-xs text-gray-400">{p.category} • {formatPrice(p.price)}</p>
                        </div>
                      </button>
                    ))}
                    <button
                      onClick={() => { navigate(`/products?search=${encodeURIComponent(searchQuery)}`); setSearchQuery(''); }}
                      className="w-full px-4 py-3 text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors text-center border-t border-gray-100 dark:border-gray-700"
                    >
                      View all results for "{searchQuery}"
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1 sm:gap-2">
              <button onClick={() => dispatch(toggleTheme())} className="lg:hidden p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all">
                {mode === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              {/* Notifications */}
              <div className="relative hidden sm:block">
                <button onClick={() => setShowNotif(!showNotif)} className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all relative">
                  <Bell size={20} />
                  {unreadNotifs > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 gradient-bg rounded-full flex items-center justify-center text-[10px] text-white font-bold">{unreadNotifs}</span>
                  )}
                </button>
                <AnimatePresence>
                  {showNotif && (
                    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
                      className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-gray-800 rounded-2xl shadow-premium-lg border border-gray-100 dark:border-gray-700 overflow-hidden z-50">
                      <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
                        <h3 className="font-semibold text-gray-900 dark:text-white">Notifications</h3>
                      </div>
                      {notifications.map(n => (
                        <div key={n.id} className={`px-4 py-3 border-b border-gray-50 dark:border-gray-700/50 ${!n.read ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}`}>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{n.title}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{n.message}</p>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link to="/wishlist" className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all relative hidden sm:flex">
                <Heart size={20} />
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-rose-500 rounded-full flex items-center justify-center text-[10px] text-white font-bold">{wishlistItems.length}</span>
                )}
              </Link>

              {/* Cart */}
              <div className="relative" ref={cartRef}>
                <button onClick={() => setShowCart(!showCart)} className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all relative">
                  <ShoppingCart size={20} />
                  {cartCount > 0 && (
                    <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-0.5 -right-0.5 w-5 h-5 gradient-bg rounded-full flex items-center justify-center text-[10px] text-white font-bold">
                      {cartCount}
                    </motion.span>
                  )}
                </button>
                <AnimatePresence>
                  {showCart && cartItems.length > 0 && (
                    <motion.div initial={{ opacity: 0, y: 8, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      className="absolute right-0 top-full mt-2 w-96 bg-white dark:bg-gray-800 rounded-2xl shadow-premium-lg border border-gray-100 dark:border-gray-700 overflow-hidden z-50">
                      <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                        <h3 className="font-semibold text-gray-900 dark:text-white">Cart ({cartCount})</h3>
                        <span className="text-sm font-bold gradient-text">{formatPrice(cartTotal)}</span>
                      </div>
                      <div className="max-h-72 overflow-y-auto">
                        {cartItems.map(item => (
                          <div key={item.id} className="flex items-center gap-3 px-4 py-3 border-b border-gray-50 dark:border-gray-700/50">
                            <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl object-cover" />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{item.name}</p>
                              <p className="text-xs text-gray-500">Qty: {item.quantity} × {formatPrice(item.price)}</p>
                            </div>
                            <button onClick={() => dispatch(removeFromCart(item.id))} className="p-1.5 text-gray-400 hover:text-red-500 transition-colors">
                              <Trash2 size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="p-4 space-y-2">
                        <Link to="/cart" onClick={() => setShowCart(false)} className="btn-secondary w-full text-center text-sm py-2.5">View Cart</Link>
                        <Link to="/checkout" onClick={() => setShowCart(false)} className="btn-primary w-full text-center text-sm py-2.5">Checkout</Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link to={isAuthenticated ? '/profile' : '/auth'}
                className="flex items-center gap-2 pl-2 pr-3 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all">
                <User size={20} />
                <span className="text-sm font-medium hidden lg:block">{isAuthenticated ? 'Account' : 'Sign In'}</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => dispatch(setMobileMenu(false))}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden" />
            <motion.div initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', damping: 25 }}
              className="fixed left-0 top-0 bottom-0 w-80 bg-white dark:bg-gray-900 z-50 overflow-y-auto lg:hidden">
              <div className="p-5">
                <div className="flex items-center justify-between mb-6">
                  <Link to="/" className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl gradient-bg flex items-center justify-center">
                      <span className="text-white font-black text-lg">N</span>
                    </div>
                    <span className="text-xl font-extrabold">Nex<span className="gradient-text">Cart</span></span>
                  </Link>
                  <button onClick={() => dispatch(setMobileMenu(false))} className="p-2"><X size={20} className="text-gray-500" /></button>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2">Categories</p>
                  {categories.map(cat => (
                    <Link key={cat.id} to={`/products?category=${cat.id}`} className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                      <span className="text-lg">{cat.icon}</span>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{cat.name}</span>
                    </Link>
                  ))}
                </div>
                <hr className="my-4 border-gray-100 dark:border-gray-800" />
                <div className="space-y-1">
                  <Link to="/wishlist" className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                    <Heart size={18} className="text-gray-500" /><span className="text-sm font-medium text-gray-700 dark:text-gray-200">Wishlist ({wishlistItems.length})</span>
                  </Link>
                  <Link to="/orders" className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                    <Package size={18} className="text-gray-500" /><span className="text-sm font-medium text-gray-700 dark:text-gray-200">Orders</span>
                  </Link>
                  <Link to="/seller" className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                    <CreditCard size={18} className="text-gray-500" /><span className="text-sm font-medium text-gray-700 dark:text-gray-200">Seller Dashboard</span>
                  </Link>
                  <Link to="/admin" className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                    <Shield size={18} className="text-gray-500" /><span className="text-sm font-medium text-gray-700 dark:text-gray-200">Admin Panel</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  const [email, setEmail] = useState('');
  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300">
      {/* Trust Bar */}
      <div className="border-b border-gray-800">
        <div className="max-w-[1440px] mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: <Truck size={24} />, title: 'Free Shipping', desc: 'On orders over $99' },
            { icon: <RotateCcw size={24} />, title: '30-Day Returns', desc: 'Hassle-free returns' },
            { icon: <Shield size={24} />, title: 'Secure Checkout', desc: '256-bit SSL encryption' },
            { icon: <Headphones size={24} />, title: '24/7 Support', desc: 'Expert assistance' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center text-blue-400 shrink-0">{item.icon}</div>
              <div>
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <p className="text-xs text-gray-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-[1440px] mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl gradient-bg flex items-center justify-center">
                <span className="text-white font-black text-lg">N</span>
              </div>
              <span className="text-lg font-extrabold text-white">NexCart</span>
            </Link>
            <p className="text-sm text-gray-400 mb-4">The premium commerce platform trusted by millions worldwide.</p>
            <div className="flex gap-3">
              {['f', 'x', 'ig', 'yt'].map((_icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-xl bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors text-sm font-bold">
                  {['𝕗', '𝕏', '📷', '▶'][i]}
                </a>
              ))}
            </div>
          </div>
          {[
            { title: 'Shop', links: ['All Products', 'Electronics', 'Fashion', 'Home & Living', 'Sports', 'Beauty'] },
            { title: 'Company', links: ['About Us', 'Careers', 'Press', 'Blog', 'Affiliate'] },
            { title: 'Support', links: ['Help Center', 'Contact Us', 'Shipping Info', 'Returns', 'FAQs'] },
            { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Accessibility'] },
          ].map(section => (
            <div key={section.title}>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">{section.title}</h3>
              <ul className="space-y-2.5">
                {section.links.map(link => (
                  <li key={link}><Link to="/products" className="text-sm text-gray-400 hover:text-white transition-colors">{link}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-lg font-bold text-white mb-1">Stay in the loop</h3>
            <p className="text-sm text-gray-400">Get exclusive deals, new arrivals, and insider-only discounts.</p>
          </div>
          <form onSubmit={e => { e.preventDefault(); setEmail(''); }} className="flex gap-2 w-full md:w-auto">
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" className="px-4 py-2.5 text-sm rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 w-full md:w-72" />
            <button type="submit" className="btn-primary shrink-0 py-2.5 px-5"><ArrowRight size={16} /></button>
          </form>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© 2025 NexCart Commerce Platform. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>🔒 Secure Payment</span>
            <span>💳 Visa</span>
            <span>💳 Mastercard</span>
            <span>💳 PayPal</span>
            <span>💳 Stripe</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
