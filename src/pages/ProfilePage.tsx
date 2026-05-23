import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { User, Package, Heart, MapPin, CreditCard, Bell, Settings, LogOut, ChevronRight, Edit3, Shield } from 'lucide-react';
import { RootState, logout } from '../store';
import { demoOrders, formatPrice, demoUser } from '../data';

const menuItems = [
  { icon: <Package size={18} />, label: 'My Orders', id: 'orders' },
  { icon: <Heart size={18} />, label: 'Wishlist', id: 'wishlist', link: '/wishlist' },
  { icon: <MapPin size={18} />, label: 'Addresses', id: 'addresses' },
  { icon: <CreditCard size={18} />, label: 'Payment Methods', id: 'payment' },
  { icon: <Bell size={18} />, label: 'Notifications', id: 'notifications' },
  { icon: <Settings size={18} />, label: 'Settings', id: 'settings' },
];

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  confirmed: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  shipped: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  delivered: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

export default function ProfilePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated, orders: storeOrders } = useSelector((s: RootState) => s.auth);
  const { items: wishlistItems } = useSelector((s: RootState) => s.wishlist);
  const [activeTab, setActiveTab] = useState('orders');

  const currentUser = user || demoUser;
  const orders = storeOrders.length > 0 ? storeOrders : demoOrders;

  if (!isAuthenticated) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 py-20 text-center">
        <User size={64} className="mx-auto text-gray-300 dark:text-gray-600 mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Sign In Required</h1>
        <p className="text-gray-400 mb-6">Please sign in to view your profile.</p>
        <Link to="/auth" className="btn-primary">Sign In</Link>
      </div>
    );
  }

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-6">
      <div className="grid lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="card p-6 space-y-6 sticky top-24">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full gradient-bg flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">{currentUser.avatar}</span>
              </div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">{currentUser.name}</h2>
              <p className="text-sm text-gray-400">{currentUser.email}</p>
              <div className="flex items-center justify-center gap-1 mt-2">
                <Shield size={12} className="text-green-500" />
                <span className="text-xs text-green-500 font-medium">Verified Account</span>
              </div>
            </div>

            <div className="space-y-1">
              {menuItems.map(item => (
                item.link ? (
                  <Link key={item.id} to={item.link} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                    <span className="text-gray-400">{item.icon}</span> {item.label}
                    {item.id === 'wishlist' && wishlistItems.length > 0 && <span className="ml-auto badge bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">{wishlistItems.length}</span>}
                    <ChevronRight size={14} className="ml-auto text-gray-300" />
                  </Link>
                ) : (
                  <button key={item.id} onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${activeTab === item.id ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'}`}>
                    <span className={activeTab === item.id ? 'text-blue-500' : 'text-gray-400'}>{item.icon}</span> {item.label}
                    <ChevronRight size={14} className="ml-auto text-gray-300" />
                  </button>
                )
              ))}
            </div>

            <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors">
              <LogOut size={18} /> Sign Out
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {activeTab === 'orders' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">My Orders</h2>
              {orders.map((order, i) => (
                <motion.div key={order.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="card p-5">
                  <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                    <div>
                      <p className="text-sm font-bold text-gray-900 dark:text-white">{order.id}</p>
                      <p className="text-xs text-gray-400">Placed on {order.date}</p>
                    </div>
                    <span className={`badge capitalize ${statusColors[order.status]}`}>{order.status}</span>
                  </div>
                  <div className="space-y-3">
                    {order.items.map(item => (
                      <div key={item.id} className="flex items-center gap-3">
                        <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{item.name}</p>
                          <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                        </div>
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">{formatPrice(item.price * item.quantity)}</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                    <div className="text-sm"><span className="text-gray-400">Total:</span> <span className="font-bold text-gray-900 dark:text-white">{formatPrice(order.total)}</span></div>
                    {order.trackingId && <p className="text-xs text-gray-400">Tracking: {order.trackingId}</p>}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'addresses' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Saved Addresses</h2>
                <button className="btn-primary py-2 px-4 text-sm">+ Add New</button>
              </div>
              {currentUser.addresses.map(addr => (
                <div key={addr.id} className="card p-5 flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-bold text-gray-900 dark:text-white">{addr.label}</span>
                      {addr.isDefault && <span className="badge bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px]">Default</span>}
                    </div>
                    <p className="text-sm text-gray-500">{addr.street}</p>
                    <p className="text-sm text-gray-500">{addr.city}, {addr.state} {addr.zip}</p>
                    <p className="text-sm text-gray-500">{addr.country}</p>
                  </div>
                  <button className="p-2 text-gray-400 hover:text-blue-500 transition-colors"><Edit3 size={16} /></button>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Account Settings</h2>
              <div className="card p-6 space-y-4">
                <h3 className="text-base font-semibold text-gray-900 dark:text-white">Personal Information</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><label className="text-xs text-gray-500 mb-1 block">Name</label><input defaultValue={currentUser.name} className="input-field" /></div>
                  <div><label className="text-xs text-gray-500 mb-1 block">Email</label><input defaultValue={currentUser.email} className="input-field" /></div>
                  <div><label className="text-xs text-gray-500 mb-1 block">Phone</label><input defaultValue={currentUser.phone || ''} className="input-field" /></div>
                </div>
                <button className="btn-primary py-2.5 px-6 text-sm">Save Changes</button>
              </div>
            </motion.div>
          )}

          {(activeTab === 'payment' || activeTab === 'notifications') && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card p-10 text-center">
              <p className="text-4xl mb-4">{activeTab === 'payment' ? '💳' : '🔔'}</p>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{activeTab === 'payment' ? 'Payment Methods' : 'Notification Settings'}</h3>
              <p className="text-sm text-gray-400">This feature is coming soon. Stay tuned!</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
