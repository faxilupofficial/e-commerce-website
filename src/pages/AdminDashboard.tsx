import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, DollarSign, ShoppingCart, Package, TrendingUp, ArrowUpRight, Shield, AlertTriangle, BarChart3, Activity, Eye, Ban, Check } from 'lucide-react';
import { adminStats, formatNumber } from '../data';

const tabs = ['Overview', 'Users', 'Products', 'Sellers', 'Settings'];

function StatCard({ title, value, change, icon, color }: { title: string; value: string; change: string; icon: React.ReactNode; color: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-5">
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center`}>{icon}</div>
        <span className="flex items-center gap-0.5 text-xs font-semibold text-green-500"><ArrowUpRight size={12} /> {change}</span>
      </div>
      <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{value}</p>
      <p className="text-xs text-gray-400 mt-1">{title}</p>
    </motion.div>
  );
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('Overview');
  const a = adminStats;

  return (
    <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-6">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <Shield size={28} className="text-blue-500" /> Admin Control Panel
          </h1>
          <p className="text-sm text-gray-400 mt-1">Manage your entire platform from one place.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 dark:bg-green-900/20">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-medium text-green-600 dark:text-green-400">System Healthy ({a.platformHealth}%)</span>
          </div>
        </div>
      </div>

      <div className="flex gap-1 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl mb-6 w-fit overflow-x-auto">
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all whitespace-nowrap ${activeTab === tab ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500 hover:text-gray-700'}`}>
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="Total Users" value={formatNumber(a.totalUsers)} change="+2.3%" icon={<Users size={20} className="text-blue-500" />} color="bg-blue-50 dark:bg-blue-900/20" />
            <StatCard title="Total Revenue" value={`$${(a.totalRevenue / 1000000).toFixed(1)}M`} change="+8.7%" icon={<DollarSign size={20} className="text-green-500" />} color="bg-green-50 dark:bg-green-900/20" />
            <StatCard title="Total Orders" value={formatNumber(a.totalOrders)} change="+12.1%" icon={<ShoppingCart size={20} className="text-purple-500" />} color="bg-purple-50 dark:bg-purple-900/20" />
            <StatCard title="Total Products" value={formatNumber(a.totalProducts)} change="+5.4%" icon={<Package size={20} className="text-amber-500" />} color="bg-amber-50 dark:bg-amber-900/20" />
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* User Growth */}
            <div className="card p-6">
              <h3 className="text-base font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2"><TrendingUp size={18} className="text-blue-500" /> User Growth</h3>
              <div className="flex items-end gap-3 h-40">
                {a.userGrowth.map((d, i) => {
                  const height = ((d.users - 120000) / (a.totalUsers - 120000)) * 100;
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <span className="text-[10px] text-gray-400 font-medium">{(d.users / 1000).toFixed(0)}k</span>
                      <div className="w-full rounded-t-lg bg-gradient-to-t from-blue-500 to-cyan-400 transition-all hover:opacity-80" style={{ height: `${height}%` }} />
                      <span className="text-[10px] text-gray-400">{d.month}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Revenue Growth */}
            <div className="card p-6">
              <h3 className="text-base font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2"><BarChart3 size={18} className="text-green-500" /> Revenue Growth</h3>
              <div className="flex items-end gap-3 h-40">
                {a.revenueGrowth.map((d, i) => {
                  const height = ((d.revenue - 1000000) / (a.monthlyRevenue - 1000000)) * 100;
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <span className="text-[10px] text-gray-400 font-medium">${(d.revenue / 1000000).toFixed(1)}M</span>
                      <div className="w-full rounded-t-lg bg-gradient-to-t from-green-500 to-emerald-400 transition-all hover:opacity-80" style={{ height: `${Math.max(20, height)}%` }} />
                      <span className="text-[10px] text-gray-400">{d.month}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Top Categories */}
          <div className="card p-6">
            <h3 className="text-base font-bold text-gray-900 dark:text-white mb-4">Top Categories by Revenue</h3>
            <div className="space-y-4">
              {a.topCategories.map((cat, i) => {
                const percentage = (cat.revenue / a.topCategories[0].revenue) * 100;
                return (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{cat.name}</span>
                      <div className="flex items-center gap-3 text-sm">
                        <span className="text-gray-400">{formatNumber(cat.orders)} orders</span>
                        <span className="font-bold text-gray-900 dark:text-white">${(cat.revenue / 1000000).toFixed(1)}M</span>
                      </div>
                    </div>
                    <div className="w-full h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${percentage}%` }} transition={{ delay: i * 0.1, duration: 0.6 }}
                        className="h-full rounded-full gradient-bg" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Alerts */}
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="card p-5 border-l-4 border-yellow-500">
              <div className="flex items-center gap-3">
                <AlertTriangle size={20} className="text-yellow-500" />
                <div>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">{a.pendingVerifications} Pending</p>
                  <p className="text-xs text-gray-400">Seller Verifications</p>
                </div>
              </div>
            </div>
            <div className="card p-5 border-l-4 border-red-500">
              <div className="flex items-center gap-3">
                <AlertTriangle size={20} className="text-red-500" />
                <div>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">{a.reportedProducts} Reported</p>
                  <p className="text-xs text-gray-400">Product Reports</p>
                </div>
              </div>
            </div>
            <div className="card p-5 border-l-4 border-blue-500">
              <div className="flex items-center gap-3">
                <Activity size={20} className="text-blue-500" />
                <div>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">{a.activeDisputes} Active</p>
                  <p className="text-xs text-gray-400">Open Disputes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'Users' && (
        <div className="card overflow-hidden">
          <div className="p-5 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
            <h3 className="font-bold text-gray-900 dark:text-white">User Management</h3>
            <span className="text-sm text-gray-400">{formatNumber(a.totalUsers)} total users</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-700">
                  {['User', 'Email', 'Role', 'Joined', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-xs text-gray-400 font-semibold uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'Alex Thompson', email: 'alex@email.com', role: 'Customer', date: 'Dec 15, 2024', status: 'Active' },
                  { name: 'Sarah Chen', email: 'sarah@email.com', role: 'Seller', date: 'Nov 20, 2024', status: 'Active' },
                  { name: 'Mike Peters', email: 'mike@email.com', role: 'Customer', date: 'Oct 5, 2024', status: 'Active' },
                  { name: 'Emily Rodriguez', email: 'emily@email.com', role: 'Seller', date: 'Sep 12, 2024', status: 'Pending' },
                  { name: 'David Kim', email: 'david@email.com', role: 'Customer', date: 'Aug 28, 2024', status: 'Suspended' },
                  { name: 'Lisa Wang', email: 'lisa@email.com', role: 'Admin', date: 'Jul 1, 2024', status: 'Active' },
                ].map((user, i) => (
                  <tr key={i} className="border-b border-gray-50 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-white text-xs font-bold">{user.name[0]}</div>
                        <span className="font-medium text-gray-900 dark:text-white">{user.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-gray-500">{user.email}</td>
                    <td className="px-5 py-4"><span className={`badge ${user.role === 'Admin' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' : user.role === 'Seller' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'}`}>{user.role}</span></td>
                    <td className="px-5 py-4 text-gray-500">{user.date}</td>
                    <td className="px-5 py-4"><span className={`badge ${user.status === 'Active' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : user.status === 'Pending' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>{user.status}</span></td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        <button className="p-1.5 text-gray-400 hover:text-blue-500 transition-colors"><Eye size={14} /></button>
                        <button className="p-1.5 text-gray-400 hover:text-green-500 transition-colors"><Check size={14} /></button>
                        <button className="p-1.5 text-gray-400 hover:text-red-500 transition-colors"><Ban size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {(activeTab === 'Products' || activeTab === 'Sellers' || activeTab === 'Settings') && (
        <div className="card p-10 text-center">
          <p className="text-4xl mb-4">{activeTab === 'Products' ? '📦' : activeTab === 'Sellers' ? '🏪' : '⚙️'}</p>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{activeTab} Management</h3>
          <p className="text-sm text-gray-400">Full {activeTab.toLowerCase()} management panel with real-time controls coming soon.</p>
        </div>
      )}
    </div>
  );
}
