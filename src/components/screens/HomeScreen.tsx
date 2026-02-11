import { Bell, MapPin, TrendingUp, TrendingDown, Star, Package, ChevronRight, RefreshCw, WifiOff, AlertTriangle, Zap } from 'lucide-react';
import { useProductCache } from '../../hooks/useProductCache';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import { useBusinessIntelligence } from '../../hooks/useBusinessIntelligence';


export function HomeScreen({ onNavigate }: { onNavigate: (route: any, params?: any) => void }) {
  const { products: trendingProducts, loading, lastUpdated, refresh } = useProductCache();
  const bi = useBusinessIntelligence('buyer');
  const isOnline = useOnlineStatus();

  const recentOrders = [
    { id: 'TG-2451', status: 'En livraison', amount: 187250, items: 2 },
    { id: 'TG-2390', status: 'Livrée', amount: 210000, items: 1 },
  ];

  const creditInsights = {
    score: bi.creditScore,
    grade: bi.creditGrade,
    creditLimit: 500000,
    availableCredit: 350000,
    nextMilestone: { score: 95, benefit: 'Crédit 30 jours sans frais' },
  };

  const highPriorityAction = bi.suggestedActions.find(a => a.priority === 'high');

  return (
    <div className="bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#10B981] to-[#059669] px-6 pt-4 pb-8 rounded-b-3xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-white/90 text-sm mb-1">Bonjour 👋</p>
            <h1 className="text-white text-xl font-semibold">Mamadou Koné</h1>
            <p className="text-white/70 text-xs mt-1">Acheteur Premium • Adidogomé</p>
          </div>
          <button
            onClick={() => onNavigate('notifications')}
            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center relative hover:bg-white/30 transition-colors"
          >
            <Bell className="w-5 h-5 text-white" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
        </div>

        {/* Quick Stats */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-white text-2xl font-bold">{creditInsights.grade}</p>
              <p className="text-white/80 text-xs">Score crédit</p>
            </div>
            <div className="text-center border-l border-white/20">
              <p className="text-white text-2xl font-bold">12</p>
              <p className="text-white/80 text-xs">Commandes</p>
            </div>
            <div className="text-center border-l border-white/20">
              <p className="text-white text-2xl font-bold">2.4M</p>
              <p className="text-white/80 text-xs">Wallet FCFA</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 sm:px-6 -mt-4">
        {bi.suggestedActions.map((action) => (
          action.priority === 'high' && (
            <div key={action.id} className={`${action.type === 'pricing' || action.type === 'marketing' ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-900/30' :
                'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-900/30'
              } border rounded-2xl p-4 mb-4 animate-in slide-in-from-top-4 duration-500 shadow-sm`}>
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 ${action.type === 'pricing' || action.type === 'marketing' ? 'bg-blue-100 dark:bg-blue-900/40' : 'bg-amber-100 dark:bg-amber-900/40'
                  } rounded-xl flex items-center justify-center flex-shrink-0`}>
                  {action.type === 'pricing' || action.type === 'marketing' ? <TrendingDown className="w-5 h-5 text-blue-600 dark:text-blue-400" /> : <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className={`text-sm font-bold ${action.type === 'pricing' || action.type === 'marketing' ? 'text-blue-900 dark:text-blue-300' : 'text-amber-900 dark:text-amber-300'}`}>{action.title}</h3>
                    <span className={`text-[10px] ${action.type === 'pricing' || action.type === 'marketing' ? 'bg-blue-200 dark:bg-blue-900/60 text-blue-900 dark:text-blue-300' :
                        'bg-amber-200 dark:bg-amber-900/60 text-amber-900 dark:text-amber-300'
                      } px-2 py-0.5 rounded-full font-bold uppercase`}>AI</span>
                  </div>
                  <p className={`text-xs ${action.type === 'pricing' || action.type === 'marketing' ? 'text-blue-800 dark:text-blue-400' : 'text-amber-800 dark:text-amber-400'} mb-1`}>{action.description}</p>
                  <p className="text-[10px] font-bold text-gray-500 mb-3 italic">Impact : {action.impact}</p>
                  <button
                    onClick={() => onNavigate(action.route as any, action.params)}
                    className={`${action.type === 'pricing' || action.type === 'marketing' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-amber-600 hover:bg-amber-700'
                      } text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors flex items-center gap-2`}
                  >
                    <Zap className="w-3 h-3" />
                    {action.actionLabel}
                  </button>
                </div>
              </div>
            </div>
          )
        ))}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Credit Unlock Banner - NEW */}
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-5 shadow-lg flex flex-col justify-center">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">🎯</span>
              </div>
              <div className="flex-1">
                <h3 className="text-white font-semibold mb-1">
                  Crédit disponible : {creditInsights.availableCredit.toLocaleString()} F
                </h3>
                <p className="text-white/90 text-xs mb-3">
                  Achetez maintenant, payez dans 15 jours sans frais
                </p>
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex-1 h-1.5 bg-white/20 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-white rounded-full"
                      style={{ width: `${(creditInsights.score / 100) * 100}%` }}
                    />
                  </div>
                  <span className="text-white text-xs font-semibold">{creditInsights.score}/100</span>
                </div>
                <p className="text-white/80 text-xs">
                  +3 points pour débloquer : {creditInsights.nextMilestone.benefit}
                </p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-4 flex flex-col justify-center">
            <div className="grid grid-cols-4 sm:grid-cols-4 gap-3">
              <button onClick={() => onNavigate('wallet')} className="group flex flex-col items-center gap-2 transition-transform hover:scale-105 active:scale-95">
                <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/50 rounded-2xl flex items-center justify-center transition-colors shadow-sm group-hover:shadow-md">
                  <span className="text-2xl">💰</span>
                </div>
                <span className="text-xs text-gray-700 dark:text-gray-300 font-medium group-hover:text-blue-600 transition-colors text-center">Recharger</span>
              </button>
              <button onClick={() => onNavigate('search')} className="group flex flex-col items-center gap-2 transition-transform hover:scale-105 active:scale-95">
                <div className="w-12 h-12 bg-green-50 dark:bg-green-900/30 group-hover:bg-green-100 dark:group-hover:bg-green-900/50 rounded-2xl flex items-center justify-center transition-colors shadow-sm group-hover:shadow-md">
                  <span className="text-2xl">📦</span>
                </div>
                <span className="text-xs text-gray-700 dark:text-gray-300 font-medium group-hover:text-green-600 transition-colors text-center">Commander</span>
              </button>
              <button className="group flex flex-col items-center gap-2 transition-transform hover:scale-105 active:scale-95">
                <div className="w-12 h-12 bg-purple-50 dark:bg-purple-900/30 group-hover:bg-purple-100 dark:group-hover:bg-purple-900/50 rounded-2xl flex items-center justify-center transition-colors shadow-sm group-hover:shadow-md">
                  <span className="text-2xl">💳</span>
                </div>
                <span className="text-xs text-gray-700 dark:text-gray-300 font-medium group-hover:text-purple-600 transition-colors text-center">Crédit</span>
              </button>
              <button className="group flex flex-col items-center gap-2 transition-transform hover:scale-105 active:scale-95">
                <div className="w-12 h-12 bg-orange-50 dark:bg-orange-900/30 group-hover:bg-orange-100 dark:group-hover:bg-orange-900/50 rounded-2xl flex items-center justify-center transition-colors shadow-sm group-hover:shadow-md">
                  <span className="text-2xl">🎯</span>
                </div>
                <span className="text-xs text-gray-700 dark:text-gray-300 font-medium group-hover:text-orange-600 transition-colors text-center">Offres</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Price Alerts */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <h2 className="font-semibold text-gray-900 dark:text-white">Prix du jour</h2>
                {!isOnline && (
                  <span className="text-[10px] bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <WifiOff className="w-3 h-3" />
                    Mode Hors-ligne
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3">
                {lastUpdated && (
                  <span className="text-[10px] text-gray-400">
                    MAJ: {new Date(lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                )}
                <button onClick={() => onNavigate('prices')} className="text-sm text-[#10B981] font-medium">Tout voir</button>
              </div>
            </div>

            <div className="space-y-3">
              {loading && trendingProducts.length === 0 ? (
                // Skeleton loading
                [1, 2, 3].map(i => (
                  <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm animate-pulse">
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                  </div>
                ))
              ) : (
                trendingProducts.slice(0, 3).map((product, index) => (
                  <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer active:scale-[0.99] transition-transform duration-200">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1 truncate">{product.name}</h3>
                        <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                          <MapPin className="w-3 h-3 shrink-0" />
                          <span className="truncate">{product.merchant} • {product.zone}</span>
                        </div>
                      </div>
                      <div className={`flex items-center gap-1 px-2 py-1 rounded-full shrink-0 ${product.trend === 'down' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' :
                        product.trend === 'up' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' :
                          'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-400'
                        }`}>
                        {product.trend === 'down' ? <TrendingDown className="w-3 h-3" /> :
                          product.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : null}
                        <span className="text-xs font-semibold">
                          {product.change && product.change > 0 ? '+' : ''}{product.change}%
                        </span>
                      </div>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-[#10B981]">{product.price.toLocaleString()}</span>
                      <span className="text-sm text-gray-500">FCFA</span>
                      {product.oldPrice && (
                        <span className="text-sm text-gray-400 line-through ml-auto">{product.oldPrice.toLocaleString()}</span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recent Orders */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-gray-900 dark:text-white">Commandes récentes</h2>
              <button onClick={() => onNavigate('orders')} className="text-sm text-[#10B981] font-medium">Voir tout</button>
            </div>
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div key={order.id} className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#10B981]/10 rounded-lg flex items-center justify-center">
                        <Package className="w-5 h-5 text-[#10B981]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white text-sm">#{order.id}</h3>
                        <p className="text-xs text-gray-600 dark:text-gray-400">{order.items} article{order.items > 1 ? 's' : ''}</p>
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${order.status === 'Livrée'
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                      : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                      }`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900 dark:text-white">{order.amount.toLocaleString()} FCFA</span>
                    <button onClick={() => onNavigate('order-detail', { id: order.id })} className="text-sm text-[#10B981] font-medium flex items-center gap-1">
                      Détails
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Merchants */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-gray-900 dark:text-white">Vendeurs recommandés</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { name: 'Mamadou Store', rating: 4.8, products: 248, verified: true },
              { name: 'Fatou SARL', rating: 4.6, products: 142, verified: true },
              { name: 'Kodjo & Co', rating: 4.9, products: 89, verified: true },
              { name: 'Boutique Eya', rating: 4.7, products: 176, verified: true },
            ].map((merchant, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-gradient-to-br from-[#10B981] to-[#059669] rounded-xl flex items-center justify-center text-white text-lg font-bold mb-3 relative">
                  {merchant.name.split(' ')[0].substring(0, 2).toUpperCase()}
                  {merchant.verified && (
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white dark:border-gray-800">
                      <span className="text-white text-[10px]">✓</span>
                    </div>
                  )}
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1 truncate">{merchant.name}</h3>
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs font-semibold text-gray-900 dark:text-white">{merchant.rating}</span>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400">{merchant.products} produits</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Spacing */}
        <div className="h-6" />
      </div>
    </div>
  );
}