import { Search, MapPin, Star, TrendingUp, Filter, ChevronLeft, WifiOff, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { useProductCache } from '../../hooks/useProductCache';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';

export function SearchScreen({ onNavigate }: { onNavigate?: (route: any, params?: any) => void }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const { products, loading, lastUpdated, simulateServerUpdate } = useProductCache();
  const isOnline = useOnlineStatus();

  // Filter products based on search
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const recentSearches = ['Riz 50kg', 'Huile végétale', 'Sucre'];
  const categories = ['Céréales', 'Huiles', 'Sucre', 'Boissons', 'Épices'];

  return (
    <div className="bg-gray-50 min-h-full">
      {/* Header */}
      <div className="bg-white px-6 pt-4 pb-4 border-b border-gray-200 sticky top-0 z-10">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-semibold text-gray-900">Rechercher</h1>
          <div className="flex gap-2">
             {!isOnline && (
                <span className="text-[10px] bg-gray-200 text-gray-600 px-2 py-1 rounded-full flex items-center gap-1">
                  <WifiOff className="w-3 h-3" />
                  Hors-ligne
                </span>
              )}
            <button 
              onClick={simulateServerUpdate}
              disabled={!isOnline}
              className={`p-2 rounded-full ${isOnline ? 'bg-blue-50 text-blue-600' : 'bg-gray-100 text-gray-400'} transition-colors`}
              title="Simuler une mise à jour serveur"
            >
              <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Chercher un produit..."
            className="w-full h-12 pl-12 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
          />
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#10B981] rounded-lg flex items-center justify-center"
          >
            <Filter className="w-4 h-4 text-white" />
          </button>
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-6 px-6 scrollbar-hide">
          <button className="px-4 py-2 bg-[#10B981] text-white rounded-full text-sm font-medium whitespace-nowrap">
            Tout
          </button>
          {categories.map((cat) => (
            <button key={cat} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium whitespace-nowrap hover:bg-gray-200">
              {cat}
            </button>
          ))}
        </div>
      </div>
      
      {/* Filter Panel */}
      {showFilters && (
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">Filtres</h3>
            <button onClick={() => setShowFilters(false)} className="text-sm text-[#10B981]">
              Fermer
            </button>
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Prix maximum</label>
              <input type="range" className="w-full" min="0" max="100000" step="5000" />
              <div className="flex justify-between text-xs text-gray-600 mt-1">
                <span>0 FCFA</span>
                <span>100,000 FCFA</span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Zone</label>
              <select className="w-full h-10 px-3 border border-gray-300 rounded-lg text-sm">
                <option>Toutes zones</option>
                <option>Tokoin</option>
                <option>Adidogomé</option>
                <option>Agoè</option>
                <option>Nyékonakpoé</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Recent Searches - Show when empty */}
      {!searchQuery && (
        <div className="px-6 py-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Recherches récentes</h3>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((term, index) => (
              <button
                key={index}
                onClick={() => setSearchQuery(term)}
                className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-50"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Results */}
      <div className="px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-600">
            <span className="font-semibold text-gray-900">{filteredProducts.length}</span> produits trouvés
          </p>
          <button className="text-sm text-[#10B981] font-medium flex items-center gap-1">
            <TrendingUp className="w-4 h-4" />
            Meilleurs prix
          </button>
        </div>

        <div className="space-y-3 pb-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => onNavigate && onNavigate('product-detail', { id: product.id })}
              className="bg-white rounded-xl overflow-hidden shadow-sm cursor-pointer"
            >
              <div className="flex gap-4 p-4">
                {/* Product Image */}
                <div className="w-20 h-20 bg-gradient-to-br from-amber-100 to-orange-200 rounded-xl flex items-center justify-center text-3xl flex-shrink-0 relative">
                  {/* Map emojis based on category if needed, or use generic */}
                  {product.category === 'Huiles' ? '🫒' : product.category === 'Sucre' ? '🧂' : '🌾'}
                  
                  {product.change && product.change < 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                      {product.change}%
                    </span>
                  )}
                </div>

                {/* Product Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-semibold text-gray-900 text-sm">{product.name}</h3>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs font-semibold text-gray-900">4.5</span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-600 mb-2">{product.category}</p>

                  <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
                    <MapPin className="w-3 h-3" />
                    <span className="truncate">{product.merchant} • {product.zone}</span>
                  </div>

                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-lg font-bold text-[#10B981]">{product.price.toLocaleString()} F</span>
                    {product.oldPrice && (
                      <span className="text-xs text-gray-400 line-through">{product.oldPrice.toLocaleString()} F</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {filteredProducts.length === 0 && (
            <div className="text-center py-10">
              <p className="text-gray-500">Aucun produit trouvé.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
