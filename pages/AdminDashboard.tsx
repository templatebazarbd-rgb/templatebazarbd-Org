
import React from 'react';
import { useAppContext } from '../context/AppContext';
import { TRANSLATIONS } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Users, FileText, ShoppingBag, DollarSign, TrendingUp, Package } from 'lucide-react';

const data = [
  { name: 'Sat', sales: 400, rev: 2400 },
  { name: 'Sun', sales: 300, rev: 1398 },
  { name: 'Mon', sales: 200, rev: 9800 },
  { name: 'Tue', sales: 278, rev: 3908 },
  { name: 'Wed', sales: 189, rev: 4800 },
  { name: 'Thu', sales: 239, rev: 3800 },
  { name: 'Fri', sales: 349, rev: 4300 },
];

export const AdminDashboard: React.FC = () => {
  const { lang } = useAppContext();
  const t = TRANSLATIONS[lang];

  return (
    <div className="container mx-auto px-4 py-12 space-y-12">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">{t.adminPanel}</h1>
        <div className="text-gray-500 font-medium">Welcome back, Admin!</div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: <ShoppingBag className="text-blue-500" />, label: t.totalOrders, value: '150', bg: 'bg-blue-50' },
          { icon: <DollarSign className="text-green-500" />, label: t.totalRevenue, value: '৳২,৫০,০০০', bg: 'bg-green-50' },
          { icon: <Package className="text-purple-500" />, label: t.totalTemplates, value: '45', bg: 'bg-purple-50' },
          { icon: <Users className="text-orange-500" />, label: t.totalUsers, value: '320', bg: 'bg-orange-50' }
        ].map((card, i) => (
          <div key={i} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-6">
            <div className={`w-14 h-14 ${card.bg} rounded-xl flex items-center justify-center text-2xl`}>
              {card.icon}
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium">{card.label}</p>
              <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight">{card.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold text-gray-900">Sales Analytics (Line Chart)</h3>
            <div className="p-2 bg-gray-50 rounded text-xs font-bold text-gray-400">DAILY</div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                <Line type="monotone" dataKey="sales" stroke="#0066FF" strokeWidth={3} dot={{r: 4, fill: '#0066FF'}} activeDot={{r: 8}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold text-gray-900">Revenue Distribution (Bar Chart)</h3>
            <div className="p-2 bg-gray-50 rounded text-xs font-bold text-gray-400">WEEKLY</div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f9fafb'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                <Bar dataKey="rev" fill="#10B981" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex justify-between items-center">
          <h3 className="text-lg font-bold text-gray-900">{t.recentOrders}</h3>
          <button className="text-primary-500 font-bold text-sm">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-sm font-bold uppercase tracking-wider">
                <th className="px-8 py-4">ID</th>
                <th className="px-8 py-4">Customer</th>
                <th className="px-8 py-4">Template</th>
                <th className="px-8 py-4">Price</th>
                <th className="px-8 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[1, 2, 3, 4, 5].map((item) => (
                <tr key={item} className="hover:bg-gray-50 transition-colors">
                  <td className="px-8 py-4 text-gray-500 font-medium">#00{item}</td>
                  <td className="px-8 py-4 font-bold text-gray-900">জন আই আহমেদ</td>
                  <td className="px-8 py-4 text-gray-600">E-Commerce Pro</td>
                  <td className="px-8 py-4 font-bold text-gray-900">৳১,৫৯৯</td>
                  <td className="px-8 py-4">
                    <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-bold">COMPLETED</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
