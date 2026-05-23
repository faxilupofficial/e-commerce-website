import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Zap, ArrowRight, Star, TrendingUp, Clock, Gift, Sparkles, Crown, ShieldCheck } from 'lucide-react';
import { products, categories, brands, heroSlides, testimonials } from '../data';
import { ProductCard } from '../components/ProductCard';

function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setCurrent(p => (p + 1) % heroSlides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[320px] sm:h-[420px] lg:h-[520px] overflow-hidden rounded-3xl">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0"
        >
          <img src={heroSlides[current].image} alt="" className="w-full h-full object-cover" />
          <div className={`absolute inset-0 bg-gradient-to-r ${heroSlides[current].color}`} />
          <div className="absolute inset-0 flex items-center">
            <div className="px-8 sm:px-12 lg:px-16 max-w-2xl">
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-semibold mb-4">
                  <Sparkles size={12} /> Limited Time Offer
                </span>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-3">{heroSlides[current].title}</h1>
                <p className="text-base sm:text-lg text-white/80 mb-6">{heroSlides[current].subtitle}</p>
                <Link to="/products" className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-gray-900 font-bold rounded-xl hover:bg-gray-100 transition-all shadow-lg active:scale-95">
                  {heroSlides[current].cta} <ArrowRight size={18} />
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
      <button onClick={() => setCurrent(p => (p - 1 + heroSlides.length) % heroSlides.length)} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm text-white flex items-center justify-center hover:bg-white/30 transition-all">
        <ChevronLeft size={20} />
      </button>
      <button onClick={() => setCurrent(p => (p + 1) % heroSlides.length)} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm text-white flex items-center justify-center hover:bg-white/30 transition-all">
        <ChevronRight size={20} />
      </button>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {heroSlides.map((_, i) => (
          <button key={i} onClick={() => setCurrent(i)} className={`h-1.5 rounded-full transition-all ${i === current ? 'w-8 bg-white' : 'w-1.5 bg-white/40'}`} />
        ))}
      </div>
    </div>
  );
}

function FlashDeals() {
  const flashProducts = products.filter(p => p.isFlashSale);
  const [timeLeft, setTimeLeft] = useState({ h: 12, m: 45, s: 30 });
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(p => {
        let { h, m, s } = p;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 23; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
            <Zap size={20} className="text-red-500" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Flash Deals</h2>
            <p className="text-xs text-gray-400">Hurry! Limited time offers</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Clock size={16} className="text-red-500" />
          <div className="flex gap-1.5">
            {[
              { val: timeLeft.h, label: 'h' },
              { val: timeLeft.m, label: 'm' },
              { val: timeLeft.s, label: 's' },
            ].map((t, i) => (
              <div key={i} className="w-10 h-10 rounded-lg bg-gray-900 dark:bg-gray-700 flex flex-col items-center justify-center">
                <span className="text-sm font-bold text-white">{String(t.val).padStart(2, '0')}</span>
                <span className="text-[8px] text-gray-400 -mt-0.5">{t.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {flashProducts.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}

function CategoriesGrid() {
  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Shop by Category</h2>
        <Link to="/products" className="text-sm font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1 hover:gap-2 transition-all">View All <ArrowRight size={14} /></Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {categories.map((cat, i) => (
          <motion.div key={cat.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Link to={`/products?category=${cat.id}`} className="group relative h-44 rounded-2xl overflow-hidden block">
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className={`absolute inset-0 bg-gradient-to-t ${cat.color} opacity-60 group-hover:opacity-70 transition-opacity`} />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <span className="text-3xl mb-2">{cat.icon}</span>
                <span className="text-base font-bold">{cat.name}</span>
                <span className="text-xs text-white/70 mt-0.5">{cat.count.toLocaleString()} products</span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function TrendingProducts() {
  const trending = products.filter(p => p.isTrending);
  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
            <TrendingUp size={20} className="text-blue-500" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Trending Now</h2>
            <p className="text-xs text-gray-400">Most popular products this week</p>
          </div>
        </div>
        <Link to="/products" className="text-sm font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1 hover:gap-2 transition-all">See More <ArrowRight size={14} /></Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
        {trending.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}

function FeaturedProducts() {
  const featured = products.filter(p => p.isFeatured);
  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
            <Crown size={20} className="text-purple-500" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Featured Collection</h2>
            <p className="text-xs text-gray-400">Hand-picked by our curators</p>
          </div>
        </div>
        <Link to="/products" className="text-sm font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1 hover:gap-2 transition-all">View All <ArrowRight size={14} /></Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
        {featured.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}

function BrandsSection() {
  return (
    <section>
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">Top Brands</h2>
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-4">
        {brands.map((brand, i) => (
          <motion.div key={brand.id} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}>
            <Link to={`/products?brand=${brand.name}`} className="card card-hover flex flex-col items-center justify-center py-5 gap-2 group">
              <span className="text-3xl group-hover:scale-110 transition-transform">{brand.logo}</span>
              <span className="text-xs font-semibold text-gray-600 dark:text-gray-300">{brand.name}</span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function PromoSection() {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <div className="relative h-64 rounded-2xl overflow-hidden group">
        <img src="https://images.pexels.com/photos/6956903/pexels-photo-6956903.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-r from-violet-600/80 to-transparent" />
        <div className="absolute inset-0 flex items-center p-8">
          <div>
            <span className="badge bg-white/20 text-white backdrop-blur-sm mb-3 text-xs"><Gift size={12} className="mr-1 inline" /> Special Offer</span>
            <h3 className="text-2xl font-bold text-white mb-2">New Season Collection</h3>
            <p className="text-sm text-white/70 mb-4">Explore our curated picks</p>
            <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:gap-3 transition-all">
              Shop Now <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
      <div className="relative h-64 rounded-2xl overflow-hidden group">
        <img src="https://images.pexels.com/photos/5872176/pexels-photo-5872176.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-r from-rose-600/80 to-transparent" />
        <div className="absolute inset-0 flex items-center p-8">
          <div>
            <span className="badge bg-white/20 text-white backdrop-blur-sm mb-3 text-xs"><Zap size={12} className="mr-1 inline" /> Deal of the Day</span>
            <h3 className="text-2xl font-bold text-white mb-2">Electronics Mega Sale</h3>
            <p className="text-sm text-white/70 mb-4">Up to 40% off premium tech</p>
            <Link to="/products?category=electronics" className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:gap-3 transition-all">
              View Deals <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function TestimonialsSection() {
  return (
    <section>
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2 text-center">What Our Customers Say</h2>
      <p className="text-sm text-gray-400 text-center mb-8">Trusted by over 2 million happy customers worldwide</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {testimonials.map((t, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="card p-6">
            <div className="flex items-center gap-0.5 mb-3">
              {[1,2,3,4,5].map(s => <Star key={s} size={14} className="fill-amber-400 text-amber-400" />)}
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-4">"{t.text}"</p>
            <div className="flex items-center gap-3">
              <span className="text-2xl">{t.avatar}</span>
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">{t.name}</p>
                <p className="text-xs text-gray-400">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function StatsSection() {
  const stats = [
    { value: '2M+', label: 'Happy Customers', icon: <Star size={20} /> },
    { value: '89K+', label: 'Products', icon: <Gift size={20} /> },
    { value: '99.7%', label: 'Uptime', icon: <ShieldCheck size={20} /> },
    { value: '4.9', label: 'App Rating', icon: <Sparkles size={20} /> },
  ];
  return (
    <section className="relative py-16 rounded-3xl overflow-hidden gradient-bg">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
      <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-8 px-8">
        {stats.map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="text-center text-white">
            <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-3">{s.icon}</div>
            <p className="text-3xl sm:text-4xl font-extrabold mb-1">{s.value}</p>
            <p className="text-sm text-white/70">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-6 space-y-12 lg:space-y-16">
      <HeroCarousel />
      <FlashDeals />
      <CategoriesGrid />
      <PromoSection />
      <TrendingProducts />
      <BrandsSection />
      <FeaturedProducts />
      <StatsSection />
      <TestimonialsSection />
    </div>
  );
}
