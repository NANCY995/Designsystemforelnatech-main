import { Search, MapPin, Star, TrendingUp, Filter, ChevronLeft, WifiOff, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { useProductCache } from '../../hooks/useProductCache';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';

export function SearchScreen({ onNavigate }: { onNavigate?: (route: any, params?: any) => void }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tout');
  const [sortByPrice, setSortByPrice] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [maxPrice, setMaxPrice] = useState(100000);
  const [selectedZone, setSelectedZone] = useState('Toutes zones');

  const { products, loading, lastUpdated, simulateServerUpdate } = useProductCache();
  const isOnline = useOnlineStatus();

  // Filter products based on search, category, price and zone
  let filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Tout' || p.category === selectedCategory;
    const matchesPrice = p.price <= maxPrice;
    const matchesZone = selectedZone === 'Toutes zones' || p.zone === selectedZone;

    return matchesSearch && matchesCategory && matchesPrice && matchesZone;
  });

  // Apply sorting
  if (sortByPrice) {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  }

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
          <button
            onClick={() => setSelectedCategory('Tout')}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === 'Tout' ? 'bg-[#10B981] text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
          >
            Tout
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === cat ? 'bg-[#10B981] text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="bg-white border-b border-gray-200 px-6 py-4 animate-in slide-in-from-top duration-300">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Filtres</h3>
            <button
              onClick={() => {
                setMaxPrice(100000);
                setSelectedZone('Toutes zones');
              }}
              className="text-xs text-[#10B981] font-bold uppercase tracking-wider"
            >
              Réinitialiser
            </button>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <label className="block text-sm font-medium text-gray-700">Prix maximum</label>
                <span className="text-sm font-bold text-[#10B981]">{maxPrice.toLocaleString()} F</span>
              </div>
              <input
                type="range"
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#10B981]"
                min="0"
                max="100000"
                step="5000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1 uppercase font-bold">
                <span>0 F</span>
                <span>100,000 F</span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Zone</label>
              <select
                value={selectedZone}
                onChange={(e) => setSelectedZone(e.target.value)}
                className="w-full h-11 px-4 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#10B981] focus:border-transparent outline-none transition-all"
              >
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
      {!searchQuery && selectedCategory === 'Tout' && !showFilters && (
        <div className="px-6 py-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Recherches récentes</h3>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((term, index) => (
              <button
                key={index}
                onClick={() => setSearchQuery(term)}
                className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-50 active:scale-95 transition-transform"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Results */}
      <div className="px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            <span className="font-semibold text-gray-900 dark:text-white">{filteredProducts.length}</span> produits trouvés
          </p>
          <button
            onClick={() => setSortByPrice(!sortByPrice)}
            className={`text-sm font-medium flex items-center gap-1 transition-all px-3 py-1.5 rounded-lg ${sortByPrice ? 'bg-[#10B981] text-white shadow-sm' : 'text-[#10B981] hover:bg-green-50'}`}
          >
            <TrendingUp className="w-4 h-4" />
            Meilleurs prix
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-12">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => onNavigate && onNavigate('product-detail', { id: product.id })}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer border border-gray-100 dark:border-gray-700/50 group"
            >
              <div className="flex sm:flex-col gap-4 p-4">
                {/* Product Image */}
                <div className="w-20 h-20 sm:w-full sm:h-32 bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/10 dark:to-blue-900/10 rounded-xl flex items-center justify-center text-3xl flex-shrink-0 relative group-hover:scale-105 transition-transform duration-300">
                  {/* Map emojis based on category if needed, or use generic */}
                  {product.category === 'Huiles' ? '🫒' : product.category === 'Sucre' ? '🧂' : '🌾'}

                  {product.change && product.change < 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full shadow-lg">
                      {product.change}%
                    </span>
                  )}
                </div>

                {/* Product Info */}
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between mb-1 gap-2">
                      <h3 className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base truncate group-hover:text-[#10B981] transition-colors">{product.name}</h3>
                      <div className="flex items-center gap-1 shrink-0">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs font-semibold text-gray-900 dark:text-white">4.5</span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">{product.category}</p>

                    <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-500 mb-3">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span className="truncate">{product.merchant} • {product.zone}</span>
                    </div>
                  </div>

                  <div className="flex items-baseline gap-2 mt-auto">
                    <span className="text-lg font-bold text-[#10B981]">{product.price.toLocaleString()} F</span>
                    {product.oldPrice && (
                      <span className="text-xs text-gray-400 line-through decoration-gray-400/50">{product.oldPrice.toLocaleString()} F</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {filteredProducts.length === 0 && (
            <div className="col-span-full text-center py-20">
              <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-gray-400 dark:text-gray-600" />
              </div>
              <p className="text-gray-500 dark:text-gray-400 font-medium">Aucun produit ne correspond à votre recherche.</p>
              <button onClick={() => setSearchQuery('')} className="mt-4 text-[#10B981] font-semibold hover:underline">Voir tous les produits</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
