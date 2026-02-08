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
    lastUpdate: lastUpdated ? new Date(lastUpdated).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : 'Maintenant',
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

      <div className="px-6 -mt-3">
        {/* Info Card */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-white text-lg">💡</span>
            </div>
            <div>
              <p className="text-sm text-blue-900 font-medium mb-1">
                Comment ça marche ?
              </p>
              <p className="text-xs text-blue-800">
                Nos agents vérifient les prix quotidiennement sur les marchés de Lomé.
                Comparez et trouvez les meilleures offres.
              </p>
            </div>
          </div>
        </div>

        {/* Price Cards */}
        <div className="space-y-4 mb-6">
          {priceData.map((item, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-sm overflow-hidden">
              {/* Header */}
              <div className="p-4 border-b border-gray-100">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{item.product}</h3>
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <Clock className="w-3 h-3" />
                      <span>Mis à jour à {item.lastUpdate}</span>
                    </div>
                  </div>
                  <div className={`flex items-center gap-1 px-2 py-1 rounded-full ${item.trend === 'down' ? 'bg-green-100 text-green-700' :
                    item.trend === 'up' ? 'bg-red-100 text-red-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                    {item.trend === 'down' ? <TrendingDown className="w-3 h-3" /> :
                      item.trend === 'up' ? <TrendingUp className="w-3 h-3" /> :
                        <Minus className="w-3 h-3" />}
                    <span className="text-xs font-semibold">
                      {item.change && item.change > 0 ? '+' : ''}{item.change}%
                    </span>
                  </div>
                </div>

                {/* Price Comparison */}
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Prix moyen</p>
                    <p className="text-2xl font-bold text-gray-900">{item.avgPrice.toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-600 mb-1">{item.vendors} vendeurs</p>
                    <p className="text-sm text-gray-700">
                      <span className="text-green-600 font-semibold">{item.minPrice.toLocaleString()}</span>
                      {' - '}
                      <span className="text-red-600 font-semibold">{item.maxPrice.toLocaleString()}</span>
                    </p>
                  </div>
                </div>

                {/* Price Range Slider */}
                <div className="relative">
                  <div className="w-full h-2 bg-gradient-to-r from-green-400 via-yellow-400 to-red-400 rounded-full"></div>
                  <div
                    className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-2 border-[#10B981] rounded-full shadow"
                    style={{
                      left: `${((item.avgPrice - item.minPrice) / (item.maxPrice - item.minPrice)) * 100}%`
                    }}
                  />
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Prix min</span>
                  <span>Prix max</span>
                </div>
              </div>

              {/* Best Deal */}
              <div className="bg-gradient-to-br from-[#10B981] to-[#059669] p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-white text-sm font-medium">🏆 Meilleure offre</span>
                  {item.bestDeal.verified && (
                    <span className="flex items-center gap-1 text-xs bg-white/20 text-white px-2 py-0.5 rounded-full">
                      <CheckCircle className="w-3 h-3" />
                      Vérifié
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-semibold mb-1">{item.bestDeal.merchant}</p>
                    <div className="flex items-center gap-1 text-white/80 text-xs">
                      <MapPin className="w-3 h-3" />
                      <span>{item.bestDeal.zone}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-white">{item.bestDeal.price.toLocaleString()}</p>
                    <p className="text-xs text-white/80">FCFA</p>
                  </div>
                </div>
                <button className="w-full mt-3 h-10 bg-white text-[#10B981] rounded-lg text-sm font-semibold hover:bg-gray-100 transition-colors">
                  Voir l'offre
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Historical Trends */}
        <div className="bg-white rounded-2xl shadow-sm p-4 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Tendance 7 jours - Riz 50kg</h3>


          {/* Interactive Chart */}
          <div className="h-48 mb-4 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={priceHistory}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                <Tooltip
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                  labelStyle={{ color: '#374151', fontWeight: 'bold' }}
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
            <div className="bg-green-50 rounded-lg p-3">
              <p className="text-xs text-gray-600 mb-1">Prix il y a 7j</p>
              <p className="text-lg font-bold text-gray-900">32,000 F</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-3">
              <p className="text-xs text-gray-600 mb-1">Économie potentielle</p>
              <p className="text-lg font-bold text-green-600">-3,500 F</p>
            </div>
          </div>
        </div>

        {/* Price Alert CTA */}
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 mb-6">
          <h3 className="text-white font-semibold mb-2">Alertes de prix 🔔</h3>
          <p className="text-white/90 text-sm mb-4">
            Recevez une notification quand le prix baisse sur vos produits favoris
          </p>
          <button className="w-full h-11 bg-white text-purple-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
            Activer les alertes
          </button>
        </div>

        {/* Bottom Spacing */}
        <div className="h-6" />
      </div>
    </div>
  );
}
