import { Search, MapPin, Star, TrendingUp, Filter, ChevronLeft } from 'lucide-react';
import { useState } from 'react';

export function SearchScreen({ onNavigate }: { onNavigate?: (route: any, params?: any) => void }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const products = [
    {
      id: 1,
      name: 'Riz Parfumé 50kg',
      category: 'Céréales',
      price: 29500,
      oldPrice: 35000,
      discount: 15,
      merchant: 'Mamadou Store',
      zone: 'Tokoin',
      rating: 4.8,
      stock: 85,
      image: '🌾',
    },
    {
      id: 2,
      name: 'Huile Végétale 20L',
      category: 'Huiles',
      price: 48000,
      merchant: 'Fatou SARL',
      zone: 'Adidogomé',
      rating: 4.6,
      stock: 28,
      stockLow: true,
      image: '🫒',
    },
    {
      id: 3,
      name: 'Sucre Blanc 50kg',
      category: 'Sucre',
      price: 42000,
      merchant: 'Koffi Distrib',
      zone: 'Agoè',
      rating: 4.7,
      stock: 45,
      image: '🧂',
    },
    {
      id: 4,
      name: 'Farine de Blé 50kg',
      category: 'Céréales',
      price: 38500,
      merchant: 'Grace Trading',
      zone: 'Nyékonakpoé',
      rating: 4.5,
      stock: 62,
      image: '🌾',
    },
  ];

  const recentSearches = ['Riz 50kg', 'Huile végétale', 'Sucre'];
  const categories = ['Céréales', 'Huiles', 'Sucre', 'Boissons', 'Épices'];

  return (
    <div className="bg-gray-50 min-h-full">
      {/* Header */}
      <div className="bg-white px-6 pt-4 pb-4 border-b border-gray-200">
        <h1 className="text-xl font-semibold text-gray-900 mb-4">Rechercher</h1>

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
            <span className="font-semibold text-gray-900">{products.length}</span> produits trouvés
          </p>
          <button className="text-sm text-[#10B981] font-medium flex items-center gap-1">
            <TrendingUp className="w-4 h-4" />
            Meilleurs prix
          </button>
        </div>

        <div className="space-y-3 pb-6">
          {products.map((product) => (
            <div
              key={product.id}
              onClick={() => onNavigate && onNavigate('product-detail', { id: product.id })}
              className="bg-white rounded-xl overflow-hidden shadow-sm cursor-pointer"
            >
              <div className="flex gap-4 p-4">
                {/* Product Image */}
                <div className="w-20 h-20 bg-gradient-to-br from-amber-100 to-orange-200 rounded-xl flex items-center justify-center text-3xl flex-shrink-0 relative">
                  {product.image}
                  {product.discount && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                      -{product.discount}%
                    </span>
                  )}
                  {product.stockLow && (
                    <span className="absolute -bottom-1 -right-1 bg-orange-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                      Stock ↓
                    </span>
                  )}
                </div>

                {/* Product Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-semibold text-gray-900 text-sm">{product.name}</h3>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs font-semibold text-gray-900">{product.rating}</span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-600 mb-2">{product.category}</p>

                  <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
                    <MapPin className="w-3 h-3" />
                    <span className="truncate">{product.merchant} • {product.zone}</span>
                  </div>

                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-xl font-bold text-[#10B981]">{product.price.toLocaleString()}</span>
                    <span className="text-xs text-gray-500">FCFA</span>
                    {product.oldPrice && (
                      <span className="text-xs text-gray-400 line-through">{product.oldPrice.toLocaleString()}</span>
                    )}
                  </div>

                  {/* Stock Indicator */}
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${product.stock > 60 ? 'bg-green-500' :
                            product.stock > 30 ? 'bg-yellow-500' :
                              'bg-orange-500'
                          }`}
                        style={{ width: `${product.stock}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-600">{product.stock} en stock</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="px-4 pb-4">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigate && onNavigate('product-detail', { id: product.id });
                  }}
                  className="w-full h-10 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors"
                >
                  Ajouter au panier
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
