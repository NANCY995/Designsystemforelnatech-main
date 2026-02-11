import { TrendingUp, TrendingDown, Minus, MapPin, Clock, CheckCircle, RefreshCw, WifiOff } from 'lucide-react';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useProductCache } from '../../hooks/useProductCache';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';

export function PricesScreen() {
  const { products, loading, lastUpdated, simulateServerUpdate } = useProductCache();
  const isOnline = useOnlineStatus();

  // Transform products for display in this specific screen
  const priceData = products.map(p => ({
    product: p.name,
    currentPrice: p.price,
    avgPrice: Math.round(p.price * 1.05), // Simulated avg
    minPrice: Math.round(p.price * 0.95), // Simulated min
    maxPrice: Math.round(p.price * 1.15), // Simulated max
    trend: p.trend || 'stable',
    change: p.change || 0,
    vendors: Math.floor(Math.random() * 10) + 5,
    lastUpdate: lastUpdated ? new Date(lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Maintenant',
    bestDeal: {
      merchant: p.merchant,
      zone: p.zone,
      price: p.price,
      verified: true,
    },
  }));

  const priceHistory = [
    { day: 'Lun', value: 65 },
    { day: 'Mar', value: 70 },
    { day: 'Mer', value: 68 },
    { day: 'Jeu', value: 75 },
    { day: 'Ven', value: 72 },
    { day: 'Sam', value: 85 },
    { day: 'Dim', value: 90 },
  ];

  return (
    <div className="bg-gray-50 min-h-full">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#10B981] to-[#059669] px-6 pt-4 pb-6 rounded-b-3xl sticky top-0 z-10">
        <div className="flex justify-between items-start mb-2">
          <h1 className="text-xl font-semibold text-white">Transparence des Prix</h1>
          <button
            onClick={simulateServerUpdate}
            disabled={!isOnline}
            className={`p-2 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors ${loading ? 'animate-spin' : ''}`}
            title="Actualiser les prix"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>
        <div className="flex justify-between items-center">
          <p className="text-white/80 text-sm">Prix vérifiés par nos agents terrain</p>
          {!isOnline && (
            <span className="text-[10px] bg-white/20 text-white px-2 py-1 rounded-full flex items-center gap-1 backdrop-blur-sm">
              <WifiOff className="w-3 h-3" />
              Hors-ligne
            </span>
          )}
        </div>
      </div>

      <div className="px-4 sm:px-6 -mt-3">
        {/* Info Card */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-900/30 rounded-xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/20">
              <span className="text-white text-lg">💡</span>
            </div>
            <div>
              <p className="text-sm text-blue-900 dark:text-blue-300 font-bold mb-1">
                Comment ça marche ?
              </p>
              <p className="text-xs text-blue-800 dark:text-blue-400/90 leading-relaxed">
                Nos agents vérifient les prix quotidiennement sur les marchés de Lomé.
                Comparez et trouvez les meilleures offres en temps réel.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Price Cards Grid */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900 dark:text-white">Prix du jour</h3>
              <span className="text-xs text-[#10B981] font-medium">Voir tout</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {priceData.map((item, index) => (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden border border-gray-100 dark:border-gray-700/50 flex flex-col group hover:shadow-md transition-all">
                  {/* Card Header */}
                  <div className="p-4 border-b border-gray-100 dark:border-gray-700/50 flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-[#10B981] transition-colors">{item.product}</h3>
                        <div className="flex items-center gap-2 text-[10px] text-gray-500 dark:text-gray-400">
                          <Clock className="w-3 h-3" />
                          <span>Mis à jour à {item.lastUpdate}</span>
                        </div>
                      </div>
                      <div className={`flex items-center gap-1 px-2 py-1 rounded-full ${item.trend === 'down' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' :
                        item.trend === 'up' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' :
                          'bg-gray-100 dark:bg-gray-700/50 text-gray-700 dark:text-gray-400'
                        }`}>
                        {item.trend === 'down' ? <TrendingDown className="w-3 h-3" /> :
                          item.trend === 'up' ? <TrendingUp className="w-3 h-3" /> :
                            <Minus className="w-3 h-3" />}
                        <span className="text-[10px] font-bold">
                          {item.change && item.change > 0 ? '+' : ''}{item.change}%
                        </span>
                      </div>
                    </div>

                    {/* Price Comparison */}
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-1">Prix moyen</p>
                        <p className="text-xl font-bold text-gray-900 dark:text-white">{item.avgPrice.toLocaleString()} F</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-1">{item.vendors} vendeurs</p>
                        <p className="text-[10px] text-gray-500 dark:text-gray-400">
                          <span className="text-green-600 dark:text-green-400 font-bold">{item.minPrice.toLocaleString()}</span>
                          {' - '}
                          <span className="text-red-600 dark:text-red-400 font-bold">{item.maxPrice.toLocaleString()}</span>
                        </p>
                      </div>
                    </div>

                    {/* Price Range Slider */}
                    <div className="relative mb-1">
                      <div className="w-full h-1.5 bg-gradient-to-r from-green-400 via-yellow-400 to-red-400 rounded-full opacity-80"></div>
                      <div
                        className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white dark:bg-gray-200 border-2 border-[#10B981] rounded-full shadow"
                        style={{
                          left: `${((item.avgPrice - item.minPrice) / (item.maxPrice - item.minPrice)) * 100}%`
                        }}
                      />
                    </div>
                  </div>

                  {/* Best Deal */}
                  <div className="bg-gradient-to-br from-[#10B981] to-[#059669] p-4 group-hover:from-[#059669] group-hover:to-[#047857] transition-all">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-white text-xs font-bold uppercase tracking-wider">🏆 Meilleure offre</span>
                      {item.bestDeal.verified && (
                        <span className="flex items-center gap-1 text-[10px] bg-white/20 text-white px-2 py-0.5 rounded-full backdrop-blur-sm">
                          <CheckCircle className="w-3 h-3" />
                          Vérifié
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white text-sm font-bold mb-0.5 truncate">{item.bestDeal.merchant}</p>
                        <div className="flex items-center gap-1 text-white/80 text-[10px]">
                          <MapPin className="w-3 h-3" />
                          <span>{item.bestDeal.zone}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-black text-white">{item.bestDeal.price.toLocaleString()}</p>
                        <p className="text-[10px] text-white/80 font-bold">FCFA</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Historical & Alerts */}
          <div className="space-y-6">
            {/* Historical Trends */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-5 border border-gray-100 dark:border-gray-700/50">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-6">Tendance 7 jours</h3>

              <div className="h-48 mb-6 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={priceHistory}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9CA3AF' }} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '12px',
                        border: 'none',
                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                        backgroundColor: '#1F2937',
                        color: '#fff'
                      }}
                      itemStyle={{ color: '#10B981' }}
                      labelStyle={{ color: '#9CA3AF', marginBottom: '4px' }}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#10B981"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#colorValue)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-green-50 dark:bg-green-900/10 rounded-xl p-3 border border-green-100 dark:border-green-900/20">
                  <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-1">Prix il y a 7j</p>
                  <p className="text-base font-bold text-gray-900 dark:text-white">32,000 F</p>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/10 rounded-xl p-3 border border-blue-100 dark:border-blue-900/20">
                  <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-1">Économie</p>
                  <p className="text-base font-bold text-green-600 dark:text-green-400">-3,500 F</p>
                </div>
              </div>
            </div>

            {/* Price Alert CTA */}
            <div className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl p-6 shadow-lg shadow-purple-500/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <TrendingDown className="w-24 h-24 text-white" />
              </div>
              <div className="relative z-10">
                <h3 className="text-white font-bold text-lg mb-2">Alertes de prix 🔔</h3>
                <p className="text-purple-50 text-sm mb-6 leading-relaxed">
                  Recevez une notification quand le prix baisse sur vos produits favoris. Ne ratez plus aucune opportunité !
                </p>
                <button className="w-full py-3 bg-white text-purple-600 rounded-xl font-bold shadow-xl hover:bg-gray-50 transition-all transform hover:-translate-y-1 active:scale-95">
                  Activer les alertes
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Spacing */}
        <div className="h-6" />
      </div>
    </div>
  );
}
