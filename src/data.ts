import { Product, Order, User } from './store';

export const categories = [
  { id: 'electronics', name: 'Electronics', icon: '💻', count: 2450, color: 'from-blue-500 to-cyan-400', image: 'https://images.pexels.com/photos/18311089/pexels-photo-18311089.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940' },
  { id: 'fashion', name: 'Fashion', icon: '👗', count: 5200, color: 'from-pink-500 to-rose-400', image: 'https://images.pexels.com/photos/8743972/pexels-photo-8743972.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940' },
  { id: 'home', name: 'Home & Living', icon: '🏠', count: 3100, color: 'from-amber-500 to-orange-400', image: 'https://images.pexels.com/photos/5998030/pexels-photo-5998030.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  { id: 'sports', name: 'Sports & Fitness', icon: '⚽', count: 1800, color: 'from-green-500 to-emerald-400', image: 'https://images.pexels.com/photos/3568521/pexels-photo-3568521.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940' },
  { id: 'beauty', name: 'Beauty & Care', icon: '✨', count: 2900, color: 'from-purple-500 to-violet-400', image: 'https://images.pexels.com/photos/6071511/pexels-photo-6071511.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940' },
  { id: 'books', name: 'Books & Media', icon: '📚', count: 4500, color: 'from-indigo-500 to-blue-400', image: 'https://images.pexels.com/photos/4765366/pexels-photo-4765366.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940' },
  { id: 'toys', name: 'Toys & Games', icon: '🎮', count: 1200, color: 'from-red-500 to-pink-400', image: 'https://images.pexels.com/photos/4225229/pexels-photo-4225229.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940' },
  { id: 'grocery', name: 'Grocery', icon: '🛒', count: 6700, color: 'from-lime-500 to-green-400', image: 'https://images.pexels.com/photos/2029663/pexels-photo-2029663.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
];

export const brands = [
  { id: 'apple', name: 'Apple', logo: '🍎', color: '#000' },
  { id: 'samsung', name: 'Samsung', logo: '📱', color: '#1428A0' },
  { id: 'nike', name: 'Nike', logo: '✓', color: '#111' },
  { id: 'sony', name: 'Sony', logo: '🎵', color: '#000' },
  { id: 'adidas', name: 'Adidas', logo: '⚡', color: '#000' },
  { id: 'lg', name: 'LG', logo: '📺', color: '#A50034' },
  { id: 'dyson', name: 'Dyson', logo: '🌀', color: '#6B48FF' },
  { id: 'bosch', name: 'Bosch', logo: '🔧', color: '#E20015' },
];

const imgElec = [
  'https://images.pexels.com/photos/18311089/pexels-photo-18311089.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/4533076/pexels-photo-4533076.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/18311088/pexels-photo-18311088.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/3568521/pexels-photo-3568521.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/4225229/pexels-photo-4225229.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/7989741/pexels-photo-7989741.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/11120516/pexels-photo-11120516.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/36680544/pexels-photo-36680544.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
];

const imgFashion = [
  'https://images.pexels.com/photos/17349806/pexels-photo-17349806.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/5693891/pexels-photo-5693891.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/8743972/pexels-photo-8743972.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/5771897/pexels-photo-5771897.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/3406022/pexels-photo-3406022.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/18533668/pexels-photo-18533668.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
];

const imgHome = [
  'https://images.pexels.com/photos/11295890/pexels-photo-11295890.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  'https://images.pexels.com/photos/5998030/pexels-photo-5998030.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  'https://images.pexels.com/photos/11296136/pexels-photo-11296136.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  'https://images.pexels.com/photos/6908357/pexels-photo-6908357.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  'https://images.pexels.com/photos/2029663/pexels-photo-2029663.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  'https://images.pexels.com/photos/376531/pexels-photo-376531.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
];

export const heroSlides = [
  { id: 1, image: 'https://images.pexels.com/photos/6956903/pexels-photo-6956903.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', title: 'Summer Mega Sale', subtitle: 'Up to 70% off on top brands', cta: 'Shop Now', color: 'from-violet-600/90 to-blue-600/90' },
  { id: 2, image: 'https://images.pexels.com/photos/5872176/pexels-photo-5872176.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', title: 'New Arrivals 2025', subtitle: 'Discover the latest in tech & fashion', cta: 'Explore', color: 'from-rose-600/90 to-orange-500/90' },
  { id: 3, image: 'https://images.pexels.com/photos/6214474/pexels-photo-6214474.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', title: 'Premium Electronics', subtitle: 'Latest gadgets at unbeatable prices', cta: 'View Deals', color: 'from-cyan-600/90 to-emerald-500/90' },
  { id: 4, image: 'https://images.pexels.com/photos/6214383/pexels-photo-6214383.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', title: 'Free Shipping Weekend', subtitle: 'No minimum order required', cta: 'Start Shopping', color: 'from-amber-600/90 to-red-500/90' },
];

export const products: Product[] = [
  // Electronics
  { id: 'e1', name: 'MacBook Pro 16" M4 Max', price: 2499, originalPrice: 2799, discount: 11, image: imgElec[0], images: [imgElec[0], imgElec[1], imgElec[2]], category: 'electronics', subcategory: 'Laptops', brand: 'Apple', rating: 4.9, reviewCount: 3420, description: 'The most powerful MacBook Pro ever with M4 Max chip. 48GB unified memory, 1TB SSD, Liquid Retina XDR display with ProMotion technology. Up to 22 hours battery life.', features: ['M4 Max Chip', '48GB Unified Memory', '1TB SSD', 'Liquid Retina XDR', '22hr Battery', 'MagSafe 3'], inStock: true, stockCount: 45, seller: 'NexCart Official', tags: ['laptop', 'apple', 'pro'], isFeatured: true, isTrending: true, colors: ['Space Black', 'Silver'] },
  { id: 'e2', name: 'Samsung Galaxy S25 Ultra', price: 1199, originalPrice: 1399, discount: 14, image: imgElec[7], images: [imgElec[7], imgElec[5], imgElec[6]], category: 'electronics', subcategory: 'Smartphones', brand: 'Samsung', rating: 4.8, reviewCount: 5670, description: 'Galaxy AI-powered smartphone with 200MP camera, Snapdragon 8 Elite, 5000mAh battery, and S Pen. Titanium design.', features: ['200MP Camera', 'Snapdragon 8 Elite', '12GB RAM', '5000mAh Battery', 'S Pen', 'Titanium Frame'], inStock: true, stockCount: 120, seller: 'Samsung Store', tags: ['phone', 'samsung', '5g'], isFeatured: true, isTrending: true, colors: ['Titanium Black', 'Titanium Gray', 'Titanium Blue'] },
  { id: 'e3', name: 'Sony WH-1000XM6 Headphones', price: 349, originalPrice: 429, discount: 19, image: imgElec[4], images: [imgElec[4], imgElec[3]], category: 'electronics', subcategory: 'Audio', brand: 'Sony', rating: 4.8, reviewCount: 8900, description: 'Industry-leading noise cancellation with Auto NC Optimizer. 40-hour battery life, Multipoint connection, LDAC codec support.', features: ['Noise Cancelling', '40hr Battery', 'LDAC', 'Multipoint', 'Auto NC Optimizer', 'Speak-to-Chat'], inStock: true, stockCount: 200, seller: 'Sony Official', tags: ['headphones', 'sony', 'wireless'], isFlashSale: true, flashSaleEnds: '2026-02-28T23:59:59', isTrending: true },
  { id: 'e4', name: 'iPad Pro 13" M4', price: 1299, originalPrice: 1499, discount: 13, image: imgElec[2], images: [imgElec[2], imgElec[0]], category: 'electronics', subcategory: 'Tablets', brand: 'Apple', rating: 4.9, reviewCount: 2100, description: 'Ultra Retina XDR OLED display, M4 chip, Thunderbolt/USB 4, Face ID, LiDAR Scanner. The ultimate iPad experience.', features: ['M4 Chip', 'Ultra Retina XDR', 'Thunderbolt', 'Face ID', 'LiDAR', 'Apple Pencil Pro'], inStock: true, stockCount: 67, seller: 'NexCart Official', tags: ['tablet', 'apple', 'ipad'], isFeatured: true },
  { id: 'e5', name: 'LG C4 65" OLED 4K TV', price: 1799, originalPrice: 2499, discount: 28, image: imgElec[1], images: [imgElec[1], imgElec[3]], category: 'electronics', subcategory: 'TVs', brand: 'LG', rating: 4.7, reviewCount: 1850, description: 'α9 AI Processor 4K Gen7, Dolby Vision & Atmos, webOS 24, Magic Remote, 120Hz refresh rate.', features: ['OLED 4K', 'α9 Processor', 'Dolby Vision', '120Hz', 'webOS 24', 'Magic Remote'], inStock: true, stockCount: 30, seller: 'LG Electronics', tags: ['tv', 'lg', '4k', 'oled'], isFlashSale: true, flashSaleEnds: '2026-02-28T23:59:59' },
  { id: 'e6', name: 'Dyson V15 Detect Absolute', price: 749, originalPrice: 899, discount: 17, image: imgElec[3], images: [imgElec[3]], category: 'electronics', subcategory: 'Appliances', brand: 'Dyson', rating: 4.6, reviewCount: 3200, description: 'Laser detect technology reveals microscopic dust. Piezo sensor measures particles. 60 min battery.', features: ['Laser Detect', 'Piezo Sensor', 'HEPA Filter', '60min Battery', 'LCD Screen', 'Auto Mode'], inStock: true, stockCount: 55, seller: 'Dyson Official', tags: ['vacuum', 'dyson', 'cordless'] },
  // Fashion
  { id: 'f1', name: 'Premium Wool Blend Overcoat', price: 289, originalPrice: 450, discount: 36, image: imgFashion[0], images: [imgFashion[0], imgFashion[2]], category: 'fashion', subcategory: 'Outerwear', brand: 'Nike', rating: 4.5, reviewCount: 890, description: 'Luxurious wool blend overcoat with satin lining. Perfect for formal and casual occasions. Tailored fit.', features: ['Wool Blend', 'Satin Lining', 'Tailored Fit', 'Two Inner Pockets', 'Notch Lapel'], inStock: true, stockCount: 75, seller: 'Fashion Hub', tags: ['coat', 'winter', 'formal'], isTrending: true, colors: ['Charcoal', 'Navy', 'Camel'], sizes: ['S', 'M', 'L', 'XL'] },
  { id: 'f2', name: 'Designer Streetwear Hoodie', price: 129, originalPrice: 189, discount: 32, image: imgFashion[4], images: [imgFashion[4], imgFashion[3]], category: 'fashion', subcategory: 'Hoodies', brand: 'Nike', rating: 4.6, reviewCount: 2340, description: 'Premium cotton blend hoodie with oversized fit. Embroidered logo, kangaroo pocket, ribbed cuffs.', features: ['Premium Cotton', 'Oversized Fit', 'Embroidered Logo', 'Kangaroo Pocket', 'Ribbed Cuffs'], inStock: true, stockCount: 150, seller: 'Urban Style', tags: ['hoodie', 'streetwear', 'casual'], isFeatured: true, colors: ['Black', 'Gray', 'Blue', 'White'], sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
  { id: 'f3', name: 'Classic Denim Collection', price: 179, originalPrice: 249, discount: 28, image: imgFashion[5], images: [imgFashion[5], imgFashion[3]], category: 'fashion', subcategory: 'Jeans', brand: 'Adidas', rating: 4.4, reviewCount: 1560, description: 'Premium selvedge denim with authentic wash. Slim tapered fit with stretch comfort technology.', features: ['Selvedge Denim', 'Slim Tapered', 'Stretch Comfort', 'Authentic Wash', 'Riveted Pockets'], inStock: true, stockCount: 200, seller: 'Denim Co.', tags: ['jeans', 'denim', 'casual'], colors: ['Indigo', 'Black', 'Light Wash'], sizes: ['28', '30', '32', '34', '36'] },
  { id: 'f4', name: 'Cotton Essentials T-Shirt Pack', price: 59, originalPrice: 89, discount: 34, image: imgFashion[1], images: [imgFashion[1]], category: 'fashion', subcategory: 'T-Shirts', brand: 'Nike', rating: 4.7, reviewCount: 4500, description: '3-pack premium Pima cotton t-shirts. Pre-shrunk, breathable, and ultra-soft. Perfect everyday essentials.', features: ['Pima Cotton', '3-Pack', 'Pre-Shrunk', 'Breathable', 'Crew Neck'], inStock: true, stockCount: 500, seller: 'Essentials Store', tags: ['tshirt', 'basic', 'cotton'], isFlashSale: true, flashSaleEnds: '2026-02-28T23:59:59', colors: ['White', 'Black', 'Gray'], sizes: ['S', 'M', 'L', 'XL'] },
  { id: 'f5', name: 'Premium Fashion Ensemble', price: 399, originalPrice: 599, discount: 33, image: imgFashion[2], images: [imgFashion[2], imgFashion[3]], category: 'fashion', subcategory: 'Sets', brand: 'Adidas', rating: 4.8, reviewCount: 670, description: 'Complete curated fashion set with coordinated pieces. High-end fabrics with modern silhouette.', features: ['Coordinated Set', 'Premium Fabric', 'Modern Silhouette', 'Versatile Style'], inStock: true, stockCount: 40, seller: 'Luxury Fashion', tags: ['set', 'premium', 'designer'], isFeatured: true, colors: ['Monochrome', 'Earth Tones'], sizes: ['S', 'M', 'L'] },
  // Home & Living
  { id: 'h1', name: 'Artisan Velvet Sofa Set', price: 1899, originalPrice: 2599, discount: 27, image: imgHome[1], images: [imgHome[1], imgHome[0]], category: 'home', subcategory: 'Furniture', brand: 'Bosch', rating: 4.7, reviewCount: 540, description: 'Handcrafted velvet sofa with solid oak frame. Deep cushioning with high-resilience foam. Includes matching accent pillows.', features: ['Velvet Upholstery', 'Oak Frame', 'HR Foam', 'Accent Pillows', '5-Year Warranty'], inStock: true, stockCount: 12, seller: 'Home Luxe', tags: ['sofa', 'furniture', 'velvet'], isFeatured: true, colors: ['Navy Blue', 'Emerald Green', 'Dusty Rose'] },
  { id: 'h2', name: 'Premium Bedding Collection', price: 349, originalPrice: 499, discount: 30, image: imgHome[2], images: [imgHome[2], imgHome[5]], category: 'home', subcategory: 'Bedding', brand: 'Bosch', rating: 4.8, reviewCount: 2100, description: '1000 thread count Egyptian cotton bedding set. Includes duvet cover, fitted sheet, and 4 pillowcases. OEKO-TEX certified.', features: ['Egyptian Cotton', '1000 TC', 'OEKO-TEX', 'Duvet + Sheet + 4 Pillows', 'Hypoallergenic'], inStock: true, stockCount: 85, seller: 'Sleep Haven', tags: ['bedding', 'cotton', 'luxury'], colors: ['White', 'Ivory', 'Gray'] },
  { id: 'h3', name: 'Designer Table Lamp Collection', price: 189, originalPrice: 279, discount: 32, image: imgHome[3], images: [imgHome[3], imgHome[4]], category: 'home', subcategory: 'Lighting', brand: 'Dyson', rating: 4.5, reviewCount: 780, description: 'Contemporary designer lamp with hand-blown glass shade. Dimmable LED with warm to cool color temperature.', features: ['Hand-Blown Glass', 'Dimmable LED', 'Color Temperature', 'Touch Control', 'Energy Efficient'], inStock: true, stockCount: 60, seller: 'Lumière', tags: ['lamp', 'lighting', 'decor'], isTrending: true },
  { id: 'h4', name: 'Luxury Living Room Set', price: 2499, originalPrice: 3499, discount: 29, image: imgHome[4], images: [imgHome[4], imgHome[0], imgHome[1]], category: 'home', subcategory: 'Furniture', brand: 'Bosch', rating: 4.9, reviewCount: 320, description: 'Complete living room transformation with premium natural wood furniture set. Includes coffee table, side tables, and media console.', features: ['Natural Wood', 'Complete Set', 'Modern Design', 'Easy Assembly', '10-Year Warranty'], inStock: true, stockCount: 8, seller: 'Home Luxe', tags: ['furniture', 'living room', 'wood'], isFlashSale: true, flashSaleEnds: '2026-02-28T23:59:59' },
  { id: 'h5', name: 'Artisan Throw Pillow Set', price: 89, originalPrice: 129, discount: 31, image: imgHome[0], images: [imgHome[0]], category: 'home', subcategory: 'Decor', brand: 'Bosch', rating: 4.6, reviewCount: 1200, description: 'Set of 4 handwoven throw pillows with removable covers. Organic cotton and linen blend.', features: ['Handwoven', '4-Pack', 'Removable Covers', 'Organic Cotton', 'Machine Washable'], inStock: true, stockCount: 150, seller: 'Artisan Home', tags: ['pillow', 'decor', 'organic'], colors: ['Earth Tones', 'Coastal', 'Modern Mono'] },
  // Sports
  { id: 's1', name: 'Pro Running Shoes Ultra Boost', price: 199, originalPrice: 249, discount: 20, image: imgFashion[4], images: [imgFashion[4]], category: 'sports', subcategory: 'Footwear', brand: 'Nike', rating: 4.7, reviewCount: 6700, description: 'Revolutionary Boost midsole technology with Continental rubber outsole. Primeknit upper for adaptive fit.', features: ['Boost Midsole', 'Continental Rubber', 'Primeknit Upper', 'Torsion System', 'Stretchweb Outsole'], inStock: true, stockCount: 300, seller: 'Sports Arena', tags: ['shoes', 'running', 'boost'], isTrending: true, colors: ['Core Black', 'Cloud White', 'Solar Red'], sizes: ['7', '8', '9', '10', '11', '12'] },
  { id: 's2', name: 'Smart Fitness Tracker Pro', price: 299, originalPrice: 399, discount: 25, image: imgElec[5], images: [imgElec[5], imgElec[6]], category: 'sports', subcategory: 'Wearables', brand: 'Samsung', rating: 4.6, reviewCount: 3400, description: 'Advanced health monitoring with ECG, SpO2, sleep tracking. GPS, 14-day battery, water resistant 50m.', features: ['ECG Monitor', 'SpO2', 'GPS Built-in', '14-Day Battery', '50m Water Resistant', '100+ Workouts'], inStock: true, stockCount: 180, seller: 'FitTech', tags: ['fitness', 'tracker', 'smart'], isFlashSale: true, flashSaleEnds: '2026-02-28T23:59:59' },
  // Beauty
  { id: 'b1', name: 'Luxury Skincare Essentials Kit', price: 159, originalPrice: 229, discount: 31, image: imgFashion[0], images: [imgFashion[0]], category: 'beauty', subcategory: 'Skincare', brand: 'Dyson', rating: 4.8, reviewCount: 4200, description: 'Complete skincare routine with cleanser, toner, serum, moisturizer, and SPF. Dermatologist-tested, cruelty-free.', features: ['5-Step System', 'Dermatologist Tested', 'Cruelty-Free', 'Vegan', 'All Skin Types'], inStock: true, stockCount: 250, seller: 'Beauty Vault', tags: ['skincare', 'organic', 'luxury'], isFeatured: true },
  // Books
  { id: 'bk1', name: 'Bestseller Book Collection 2025', price: 49, originalPrice: 79, discount: 38, image: imgElec[6], images: [imgElec[6]], category: 'books', subcategory: 'Fiction', brand: 'Sony', rating: 4.5, reviewCount: 1800, description: 'Curated collection of 5 bestselling novels from 2025. Award-winning authors, signed editions available.', features: ['5 Books', 'Bestsellers', 'Signed Available', 'Premium Binding', 'Gift Boxed'], inStock: true, stockCount: 400, seller: 'BookNook', tags: ['books', 'fiction', 'bestseller'] },
];

export const coupons = [
  { code: 'WELCOME20', discount: 20, type: 'percentage' as const, minOrder: 50, description: '20% off your first order' },
  { code: 'FLASH50', discount: 50, type: 'fixed' as const, minOrder: 200, description: '$50 off orders above $200' },
  { code: 'SUMMER15', discount: 15, type: 'percentage' as const, minOrder: 100, description: '15% off summer collection' },
  { code: 'FREESHIP', discount: 0, type: 'shipping' as const, minOrder: 0, description: 'Free shipping on all orders' },
];

export const reviews = [
  { id: 'r1', user: 'Alex Johnson', avatar: '👨‍💼', rating: 5, comment: 'Absolutely incredible product! The quality exceeded my expectations. Shipping was fast too.', date: '2025-12-15', productId: 'e1', helpful: 45 },
  { id: 'r2', user: 'Sarah Chen', avatar: '👩‍💻', rating: 5, comment: 'Best purchase I\'ve made this year. The attention to detail is remarkable.', date: '2025-12-18', productId: 'e2', helpful: 32 },
  { id: 'r3', user: 'Mike Peters', avatar: '👨‍🎨', rating: 4, comment: 'Great value for money. Minor issue with packaging but product itself is top notch.', date: '2025-12-10', productId: 'e3', helpful: 28 },
  { id: 'r4', user: 'Emily Rodriguez', avatar: '👩‍🔬', rating: 5, comment: 'I\'m a repeat customer and NexCart never disappoints. This product is premium quality.', date: '2025-12-20', productId: 'f1', helpful: 51 },
  { id: 'r5', user: 'David Kim', avatar: '👨‍💻', rating: 5, comment: 'Exceeded all expectations. The build quality is outstanding and it arrived earlier than expected.', date: '2025-12-12', productId: 'h1', helpful: 38 },
  { id: 'r6', user: 'Lisa Wang', avatar: '👩‍🎓', rating: 4, comment: 'Beautiful design and great functionality. Would definitely recommend to friends.', date: '2025-12-22', productId: 'e4', helpful: 22 },
];

export const testimonials = [
  { name: 'Jennifer Martinez', role: 'Verified Buyer', avatar: '👩‍💼', text: 'NexCart transformed my shopping experience. The interface is intuitive, products are genuine, and delivery is always on time. 5 stars!', rating: 5 },
  { name: 'Robert Chang', role: 'Premium Member', avatar: '👨‍🏫', text: 'I\'ve been shopping online for 10+ years and NexCart is by far the best platform. Their customer service is exceptional.', rating: 5 },
  { name: 'Priya Sharma', role: 'Verified Buyer', avatar: '👩‍⚕️', text: 'The product quality and variety on NexCart is unmatched. I love the personalized recommendations and easy returns.', rating: 5 },
  { name: 'James Wilson', role: 'Seller Partner', avatar: '👨‍💻', text: 'As a seller, NexCart provides the best tools and analytics. My sales have grown 300% since joining the platform.', rating: 5 },
];

export const demoUser: User = {
  id: 'u1',
  name: 'Alex Thompson',
  email: 'alex@nexcart.com',
  avatar: '👤',
  role: 'customer',
  phone: '+1 (555) 123-4567',
  joinDate: '2024-06-15',
  addresses: [
    { id: 'a1', label: 'Home', street: '123 Innovation Drive', city: 'San Francisco', state: 'CA', zip: '94102', country: 'United States', isDefault: true },
    { id: 'a2', label: 'Office', street: '456 Tech Boulevard, Suite 800', city: 'San Francisco', state: 'CA', zip: '94105', country: 'United States', isDefault: false },
  ],
};

export const demoOrders: Order[] = [
  { id: 'ORD-2025-7841', items: [{ ...products[0], quantity: 1 }], total: 2499, status: 'delivered', date: '2025-12-01', address: demoUser.addresses[0], paymentMethod: 'Visa •••• 4242', trackingId: 'NXC1234567890' },
  { id: 'ORD-2025-7842', items: [{ ...products[2], quantity: 1 }, { ...products[6], quantity: 2 }], total: 607, status: 'shipped', date: '2025-12-15', address: demoUser.addresses[1], paymentMethod: 'Mastercard •••• 8888', trackingId: 'NXC0987654321' },
  { id: 'ORD-2025-7843', items: [{ ...products[9], quantity: 1 }], total: 349, status: 'confirmed', date: '2025-12-20', address: demoUser.addresses[0], paymentMethod: 'PayPal', trackingId: 'NXC1122334455' },
];

export const sellerStats = {
  totalRevenue: 284500,
  monthlyRevenue: 42300,
  totalOrders: 1247,
  monthlyOrders: 186,
  totalProducts: 89,
  activeProducts: 76,
  avgRating: 4.7,
  returnRate: 2.3,
  conversionRate: 3.8,
  topProducts: products.slice(0, 5),
  revenueData: [
    { month: 'Jul', revenue: 28000 },
    { month: 'Aug', revenue: 32000 },
    { month: 'Sep', revenue: 29000 },
    { month: 'Oct', revenue: 35000 },
    { month: 'Nov', revenue: 41000 },
    { month: 'Dec', revenue: 42300 },
  ],
  ordersByStatus: { pending: 12, confirmed: 24, shipped: 45, delivered: 98, cancelled: 7 },
};

export const adminStats = {
  totalUsers: 145200,
  totalSellers: 2340,
  totalProducts: 89500,
  totalOrders: 567800,
  totalRevenue: 12450000,
  monthlyRevenue: 1840000,
  pendingVerifications: 34,
  reportedProducts: 12,
  activeDisputes: 8,
  platformHealth: 99.7,
  userGrowth: [
    { month: 'Jul', users: 128000 },
    { month: 'Aug', users: 131000 },
    { month: 'Sep', users: 134500 },
    { month: 'Oct', users: 138000 },
    { month: 'Nov', users: 142000 },
    { month: 'Dec', users: 145200 },
  ],
  revenueGrowth: [
    { month: 'Jul', revenue: 1200000 },
    { month: 'Aug', revenue: 1380000 },
    { month: 'Sep', revenue: 1450000 },
    { month: 'Oct', revenue: 1620000 },
    { month: 'Nov', revenue: 1780000 },
    { month: 'Dec', revenue: 1840000 },
  ],
  topCategories: [
    { name: 'Electronics', revenue: 4200000, orders: 156000 },
    { name: 'Fashion', revenue: 3100000, orders: 189000 },
    { name: 'Home & Living', revenue: 2800000, orders: 98000 },
    { name: 'Sports', revenue: 1200000, orders: 67000 },
    { name: 'Beauty', revenue: 1150000, orders: 57800 },
  ],
};

export const formatPrice = (price: number) => `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const formatNumber = (n: number) => n.toLocaleString();
