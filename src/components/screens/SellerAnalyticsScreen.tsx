import { ArrowLeft, TrendingUp, Package, DollarSign, Users, Eye, Heart, Star, Calendar, BarChart3 } from 'lucide-react';
import { useState } from 'react';

export function SellerAnalyticsScreen({ onBack }: { onBack: () => void }) {
  const [period, setPeriod] = useState<'7d' | '30d' | '90d'>('30d');

  const stats = {
    revenue: {
      total: 4250000,
      change: +18,
      data: period === '7d' ? [120000, 135000, 150000, 142000, 168000, 175000, 180000] : 
            period === '30d' ? [850000, 920000, 1050000, 1430000] :
            [2100000, 2250000, 2800000, 3100000, 3450000, 3890000, 4250000, 4250000, 4250000]
    },
    orders: {
      total: 248,
      change: +12,
      pending: 3,
      completed: 245,
    },
    products: {
      total: 15,
      active: 12,
      lowStock: 3,
      outOfStock: 0,
    },
    customers: {
      total: 89,
      new: 12,
      returning: 77,
      retention: 86,
    },
    rating: {
      average: 4.8,
      total: 142,
      distribution: {
        5: 98,
        4: 32,
        3: 8,
        2: 3,
        1: 1,
      }
    }
  };

  const topProducts = [
    { name: 'Riz parfumé 50kg', sales: 248, revenue: 7316000, stock: 85, views: 1240, image: '🌾' },
    { name: 'Huile végétale 20L', sales: 156, revenue: 7488000, stock: 42, views: 892, image: '🫒' },
    { name: 'Sucre blanc 50kg', sales: 89, revenue: 3738000, stock: 12, views: 567, image: '🍬' },
  ];

  const recentOrders = [
    { id: 'TG-2451', customer: 'Boutique Kofi', amount: 187250, date: '24 Jan', status: 'in_delivery' },
    { id: 'TG-2448', customer: 'Mini Market Afia', amount: 145000, date: '23 Jan', status: 'delivered' },
    { id: 'TG-2445', customer: 'Grace Trading', amount: 320000, date: '22 Jan', status: 'delivered' },
  ];

  const maxRevenue = Math.max(...stats.revenue.data);

  return (
    <div className="bg-gray-50 min-h-full">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#10B981] to-[#059669] px-6 pt-4 pb-6 rounded-b-3xl">
        <div className="flex items-center gap-3 mb-4">
          <button 
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/20"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="font-semibold text-white">Mes Statistiques</h1>
        </div>

        {/* Period Selector */}
        <div className="flex gap-2">
          <button
            onClick={() => setPeriod('7d')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              period === '7d'
                ? 'bg-white text-[#10B981]'
                : 'bg-white/20 text-white'
            }`}
          >
            7 jours
          </button>
          <button
            onClick={() => setPeriod('30d')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              period === '30d'
                ? 'bg-white text-[#10B981]'
                : 'bg-white/20 text-white'
            }`}
          >
            30 jours
          </button>
          <button
            onClick={() => setPeriod('90d')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              period === '90d'
                ? 'bg-white text-[#10B981]'
                : 'bg-white/20 text-white'
            }`}
          >
            90 jours
          </button>
        </div>
      </div>

      <div className="px-6 -mt-4">
        {/* Revenue Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Chiffre d'affaires</p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-gray-900">
                  {(stats.revenue.total / 1000000).toFixed(1)}M
                </span>
                <span className="text-gray-600">FCFA</span>
              </div>
            </div>
            <div className={`flex items-center gap-1 px-3 py-1 rounded-full ${
              stats.revenue.change > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-semibold">+{stats.revenue.change}%</span>
            </div>
          </div>

          {/* Mini Chart */}
          <div className="h-24 flex items-end gap-1">
            {stats.revenue.data.map((value, index) => (
              <div
                key={index}
                className="flex-1 bg-gradient-to-t from-[#10B981] to-[#34D399] rounded-t"
                style={{
                  height: `${(value / maxRevenue) * 100}%`,
                  opacity: 0.7 + (index / stats.revenue.data.length) * 0.3
                }}
              />
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <Package className="w-4 h-4 text-blue-600" />
              </div>
              <span className="text-sm text-gray-600">Commandes</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-1">{stats.orders.total}</p>
            <div className="flex items-center gap-1 text-xs">
              <span className="text-green-600 font-semibold">+{stats.orders.change}%</span>
              <span className="text-gray-500">vs période précédente</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                <Users className="w-4 h-4 text-purple-600" />
              </div>
              <span className="text-sm text-gray-600">Clients</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-1">{stats.customers.total}</p>
            <div className="flex items-center gap-1 text-xs">
              <span className="text-blue-600 font-semibold">{stats.customers.new} nouveaux</span>
              <span className="text-gray-500">ce mois</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Star className="w-4 h-4 text-yellow-600" />
              </div>
              <span className="text-sm text-gray-600">Note moyenne</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-1">{stats.rating.average}</p>
            <div className="flex items-center gap-1 text-xs">
              <span className="text-gray-600">{stats.rating.total} évaluations</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-green-600" />
              </div>
              <span className="text-sm text-gray-600">Rétention</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-1">{stats.customers.retention}%</p>
            <div className="flex items-center gap-1 text-xs">
              <span className="text-gray-600">{stats.customers.returning} clients réguliers</span>
            </div>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Produits les plus vendus</h3>
            <button className="text-sm text-[#10B981] font-medium">Voir tout</button>
          </div>

          <div className="space-y-3">
            {topProducts.map((product, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-100 to-orange-200 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                  {product.image}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 text-sm mb-1">{product.name}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-600">
                    <span className="flex items-center gap-1">
                      <Package className="w-3 h-3" />
                      {product.sales} ventes
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {product.views}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-[#10B981]">
                    {(product.revenue / 1000).toFixed(0)}K
                  </p>
                  <p className={`text-xs ${
                    product.stock < 20 ? 'text-orange-600' : 'text-gray-600'
                  }`}>
                    Stock: {product.stock}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Commandes récentes</h3>
            <button className="text-sm text-[#10B981] font-medium">Voir tout</button>
          </div>

          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm mb-1">#{order.id}</p>
                  <p className="text-xs text-gray-600">{order.customer}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-900 mb-1">
                    {order.amount.toLocaleString()} F
                  </p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    order.status === 'delivered'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-blue-100 text-blue-700'
                  }`}>
                    {order.status === 'delivered' ? 'Livrée' : 'En cours'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Rating Distribution */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Distribution des notes</h3>
          
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((stars) => {
              const count = stats.rating.distribution[stars as keyof typeof stats.rating.distribution];
              const percentage = (count / stats.rating.total) * 100;
              
              return (
                <div key={stars} className="flex items-center gap-3">
                  <div className="flex items-center gap-1 w-16">
                    <span className="text-sm text-gray-700">{stars}</span>
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  </div>
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-yellow-400 rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 w-12 text-right">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3 pb-6">
          <button className="flex items-center justify-center gap-2 h-11 bg-[#10B981] text-white rounded-xl font-semibold hover:bg-[#059669] transition-colors">
            <BarChart3 className="w-5 h-5" />
            Rapport détaillé
          </button>
          <button className="flex items-center justify-center gap-2 h-11 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50">
            <Calendar className="w-5 h-5" />
            Exporter
          </button>
        </div>
      </div>
    </div>
  );
}
