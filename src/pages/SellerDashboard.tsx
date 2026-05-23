import { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, ShoppingCart, Star, TrendingUp, ArrowUpRight, ArrowDownRight, BarChart3, AlertTriangle, Box, Settings, Plus, Eye } from 'lucide-react';
import { sellerStats, formatPrice, formatNumber, products } from '../data';

const tabs = ['Overview', 'Products', 'Orders', 'Analytics'];

function StatCard({ title, value, change, positive, icon }: { title: string; value: string; change: string; positive: boolean; icon: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-500">{icon}</div>
        <span className={`flex items-center gap-0.5 text-xs font-semibold ${positive ? 'text-green-500' : 'text-red-500'}`}>
          {positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />} {change}
        </span>
      </div>
      <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{value}</p>
      <p className="text-xs text-gray-400 mt-1">{title}</p>
    </motion.div>
  );
}

function MiniChart({ data }: { data: { month: string; revenue: number }[] }) {
  const max = Math.max(...data.map(d => d.revenue));
  return (
    <div className="flex items-end gap-2 h-32">
      {data.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <div className="w-full rounded-t-lg gradient-bg transition-all hover:opacity-80" style={{ height: `${(d.revenue / max) * 100}%` }} />
          <span className="text-[10px] text-gray-400">{d.month}</span>
        </div>
      ))}
    </div>
  );
}

export default function SellerDashboard() {
  const [activeTab, setActiveTab] = useState('Overview');
  const s = sellerStats;

  return (
    <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-6">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Seller Dashboard</h1>
          <p className="text-sm text-gray-400">Welcome back! Here's your business overview.</p>
        </div>
        <button className="btn-primary py-2.5 px-5 text-sm"><Plus size={16} /> Add Product</button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl mb-6 w-fit overflow-x-auto">
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all whitespace-nowrap ${activeTab === tab ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}>
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="Total Revenue" value={formatPrice(s.totalRevenue)} change="+12.5%" positive icon={<DollarSign size={20} />} />
            <StatCard title="Monthly Revenue" value={formatPrice(s.monthlyRevenue)} change="+8.3%" positive icon={<TrendingUp size={20} />} />
            <StatCard title="Total Orders" value={formatNumber(s.totalOrders)} change="+15.2%" positive icon={<ShoppingCart size={20} />} />
            <StatCard title="Avg Rating" value={s.avgRating.toString()} change="+0.2" positive icon={<Star size={20} />} />
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="card p-6">
              <h3 className="text-base font-bold text-gray-900 dark:text-white mb-4">Revenue Trend</h3>
              <MiniChart data={s.revenueData} />
            </div>
            <div className="card p-6">
              <h3 className="text-base font-bold text-gray-900 dark:text-white mb-4">Order Status</h3>
              <div className="space-y-3">
                {Object.entries(s.ordersByStatus).map(([status, count]) => (
                  <div key={status} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${status === 'delivered' ? 'bg-green-500' : status === 'shipped' ? 'bg-purple-500' : status === 'confirmed' ? 'bg-blue-500' : status === 'pending' ? 'bg-yellow-500' : 'bg-red-500'}`} />
                      <span className="text-sm text-gray-600 dark:text-gray-300 capitalize">{status}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-32 h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div className="h-full gradient-bg rounded-full" style={{ width: `${(count / s.monthlyOrders) * 100}%` }} />
                      </div>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white w-8 text-right">{count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-base font-bold text-gray-900 dark:text-white mb-4">Top Products</h3>
            <div className="space-y-3">
              {s.topProducts.map((p, i) => (
                <div key={p.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                  <span className="text-sm font-bold text-gray-300 w-6">#{i + 1}</span>
                  <img src={p.image} alt={p.name} className="w-12 h-12 rounded-xl object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{p.name}</p>
                    <p className="text-xs text-gray-400">{p.category} • {p.reviewCount} reviews</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-gray-900 dark:text-white">{formatPrice(p.price)}</p>
                    <div className="flex items-center gap-0.5"><Star size={10} className="fill-amber-400 text-amber-400" /><span className="text-xs text-gray-400">{p.rating}</span></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="card p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-green-50 dark:bg-green-900/20 flex items-center justify-center"><Box size={20} className="text-green-500" /></div>
              <div>
                <p className="text-lg font-bold text-gray-900 dark:text-white">{s.activeProducts}/{s.totalProducts}</p>
                <p className="text-xs text-gray-400">Active Products</p>
              </div>
            </div>
            <div className="card p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center"><BarChart3 size={20} className="text-amber-500" /></div>
              <div>
                <p className="text-lg font-bold text-gray-900 dark:text-white">{s.conversionRate}%</p>
                <p className="text-xs text-gray-400">Conversion Rate</p>
              </div>
            </div>
            <div className="card p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center"><AlertTriangle size={20} className="text-red-500" /></div>
              <div>
                <p className="text-lg font-bold text-gray-900 dark:text-white">{s.returnRate}%</p>
                <p className="text-xs text-gray-400">Return Rate</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'Products' && (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-700">
                  <th className="text-left px-5 py-4 text-xs text-gray-400 font-semibold uppercase">Product</th>
                  <th className="text-left px-5 py-4 text-xs text-gray-400 font-semibold uppercase">Price</th>
                  <th className="text-left px-5 py-4 text-xs text-gray-400 font-semibold uppercase">Stock</th>
                  <th className="text-left px-5 py-4 text-xs text-gray-400 font-semibold uppercase">Rating</th>
                  <th className="text-left px-5 py-4 text-xs text-gray-400 font-semibold uppercase">Status</th>
                  <th className="text-right px-5 py-4 text-xs text-gray-400 font-semibold uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.slice(0, 10).map(p => (
                  <tr key={p.id} className="border-b border-gray-50 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white truncate max-w-[200px]">{p.name}</p>
                          <p className="text-xs text-gray-400">{p.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 font-semibold text-gray-900 dark:text-white">{formatPrice(p.price)}</td>
                    <td className="px-5 py-4">
                      <span className={`text-sm ${p.stockCount < 20 ? 'text-red-500 font-semibold' : 'text-gray-600 dark:text-gray-300'}`}>{p.stockCount}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1"><Star size={12} className="fill-amber-400 text-amber-400" /><span>{p.rating}</span></div>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`badge ${p.inStock ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700'}`}>
                        {p.inStock ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button className="p-2 text-gray-400 hover:text-blue-500 transition-colors"><Eye size={16} /></button>
                      <button className="p-2 text-gray-400 hover:text-blue-500 transition-colors"><Settings size={16} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {(activeTab === 'Orders' || activeTab === 'Analytics') && (
        <div className="card p-10 text-center">
          <p className="text-4xl mb-4">{activeTab === 'Orders' ? '📦' : '📊'}</p>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{activeTab} Dashboard</h3>
          <p className="text-sm text-gray-400">Full {activeTab.toLowerCase()} management coming soon with real-time data.</p>
        </div>
      )}
    </div>
  );
}
