import { Star, MapPin, TrendingUp, Package, Clock, CheckCircle, AlertCircle } from 'lucide-react';

export function CardsSection() {
  return (
    <div className="p-6 lg:p-12 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">Cards</h1>
        <p className="text-gray-600">
          Conteneurs réutilisables pour afficher produits, marchands, commandes et prix
        </p>
      </div>

      {/* Product Card */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Product Card</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Basic Product Card */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative">
              <div className="aspect-[4/3] bg-gradient-to-br from-amber-100 to-orange-200 flex items-center justify-center">
                <Package className="w-16 h-16 text-orange-400" />
              </div>
              <span className="absolute top-3 right-3 bg-[#10B981] text-white text-xs font-semibold px-2 py-1 rounded-full">
                -15%
              </span>
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-900">Riz Parfumé 50kg</h3>
                <div className="flex items-center gap-1 text-xs">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-gray-600">4.8</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-3">Qualité premium, import Thaïlande</p>
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-2xl font-semibold text-[#10B981]">29,750</span>
                <span className="text-sm text-gray-500">FCFA</span>
                <span className="text-sm text-gray-400 line-through ml-auto">35,000</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                <MapPin className="w-3 h-3" />
                <span>Tokoin, Lomé</span>
              </div>
              <button className="w-full h-10 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors">
                Ajouter au panier
              </button>
            </div>
          </div>

          {/* Product Card - Stock Alert */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative">
              <div className="aspect-[4/3] bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center">
                <Package className="w-16 h-16 text-indigo-400" />
              </div>
              <span className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                Stock bas
              </span>
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-900">Huile Végétale 20L</h3>
                <div className="flex items-center gap-1 text-xs">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-gray-600">4.6</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-3">100% pure, sans additifs</p>
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-2xl font-semibold text-[#10B981]">48,000</span>
                <span className="text-sm text-gray-500">FCFA</span>
              </div>
              <div className="mb-3">
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span>Stock restant</span>
                  <span className="font-medium text-orange-600">3 unités</span>
                </div>
                <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-orange-500 rounded-full" style={{ width: '15%' }} />
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                <MapPin className="w-3 h-3" />
                <span>Adidogomé, Lomé</span>
              </div>
              <button className="w-full h-10 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors">
                Commander vite
              </button>
            </div>
          </div>

          {/* Product Card - Out of Stock */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden opacity-75">
            <div className="relative">
              <div className="aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                <Package className="w-16 h-16 text-gray-400" />
              </div>
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <span className="bg-white text-gray-900 text-sm font-semibold px-4 py-2 rounded-full">
                  Rupture de stock
                </span>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Sucre Blanc 50kg</h3>
              <p className="text-sm text-gray-600 mb-3">Sucre cristallisé premium</p>
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-2xl font-semibold text-gray-400">42,000</span>
                <span className="text-sm text-gray-400">FCFA</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                <MapPin className="w-3 h-3" />
                <span>Nyékonakpoé, Lomé</span>
              </div>
              <button 
                disabled
                className="w-full h-10 bg-gray-200 text-gray-500 rounded-lg text-sm font-medium cursor-not-allowed"
              >
                Me notifier
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Merchant Card */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Merchant Card</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {/* Verified Merchant */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-4 mb-4">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-[#10B981] to-[#059669] rounded-xl flex items-center justify-center text-white text-xl font-bold">
                  MA
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-gray-900">Mamadou Store</h3>
                  <span className="text-xs bg-[#10B981]/10 text-[#10B981] px-2 py-0.5 rounded-full font-medium">
                    Vérifié
                  </span>
                </div>
                <p className="text-sm text-gray-600">Grossiste alimentaire</p>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-semibold text-gray-900">4.8</span>
                    <span className="text-xs text-gray-500">(142 avis)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4 py-4 border-y border-gray-200">
              <div className="text-center">
                <p className="text-2xl font-semibold text-gray-900">248</p>
                <p className="text-xs text-gray-600">Produits</p>
              </div>
              <div className="text-center border-l border-gray-200">
                <p className="text-2xl font-semibold text-gray-900">95%</p>
                <p className="text-xs text-gray-600">Livraison</p>
              </div>
              <div className="text-center border-l border-gray-200">
                <p className="text-2xl font-semibold text-[#10B981]">A+</p>
                <p className="text-xs text-gray-600">Score crédit</p>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>Tokoin, Lomé</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                <span>Livraison sous 24-48h</span>
              </div>
            </div>

            <button className="w-full h-10 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors">
              Voir la boutique
            </button>
          </div>

          {/* New Merchant */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-gray-400 to-gray-600 rounded-xl flex items-center justify-center text-white text-xl font-bold">
                FK
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-gray-900">Fatou Koffi SARL</h3>
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">
                    Nouveau
                  </span>
                </div>
                <p className="text-sm text-gray-600">Distributeur produits secs</p>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-semibold text-gray-900">4.2</span>
                    <span className="text-xs text-gray-500">(8 avis)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4 py-4 border-y border-gray-200">
              <div className="text-center">
                <p className="text-2xl font-semibold text-gray-900">34</p>
                <p className="text-xs text-gray-600">Produits</p>
              </div>
              <div className="text-center border-l border-gray-200">
                <p className="text-2xl font-semibold text-gray-900">100%</p>
                <p className="text-xs text-gray-600">Livraison</p>
              </div>
              <div className="text-center border-l border-gray-200">
                <p className="text-2xl font-semibold text-gray-600">N/A</p>
                <p className="text-xs text-gray-600">Score crédit</p>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>Agoè, Lomé</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                <span>Livraison sous 48-72h</span>
              </div>
            </div>

            <button className="w-full h-10 border-2 border-[#10B981] text-[#10B981] rounded-lg text-sm font-medium hover:bg-[#10B981]/10 transition-colors">
              Voir la boutique
            </button>
          </div>
        </div>
      </div>

      {/* Order Card */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Card</h2>
        <div className="space-y-4 max-w-2xl">
          {/* In Progress Order */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-gray-900">Commande #TG-2451</h3>
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
                    En livraison
                  </span>
                </div>
                <p className="text-sm text-gray-600">24 janvier 2026 • 14:30</p>
              </div>
              <button className="text-[#10B981] text-sm font-medium hover:underline">
                Suivre
              </button>
            </div>

            <div className="space-y-3 mb-4 pb-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Package className="w-6 h-6 text-gray-400" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">Riz parfumé 50kg</p>
                  <p className="text-sm text-gray-600">3 x 29,750 FCFA</p>
                </div>
                <p className="font-semibold text-gray-900">89,250 F</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Package className="w-6 h-6 text-gray-400" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">Huile végétale 20L</p>
                  <p className="text-sm text-gray-600">2 x 48,000 FCFA</p>
                </div>
                <p className="font-semibold text-gray-900">96,000 F</p>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Sous-total</span>
                <span className="text-gray-900">185,250 FCFA</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Livraison</span>
                <span className="text-gray-900">2,000 FCFA</span>
              </div>
              <div className="flex justify-between font-semibold pt-2 border-t border-gray-200">
                <span className="text-gray-900">Total</span>
                <span className="text-[#10B981]">187,250 FCFA</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
              <MapPin className="w-4 h-4" />
              <span>Livraison à Tokoin, Lomé</span>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 h-10 border-2 border-[#10B981] text-[#10B981] rounded-lg text-sm font-medium hover:bg-[#10B981]/10 transition-colors">
                Contacter vendeur
              </button>
              <button className="flex-1 h-10 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors">
                Code de livraison
              </button>
            </div>
          </div>

          {/* Completed Order */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-gray-900">Commande #TG-2390</h3>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" />
                    Livrée
                  </span>
                </div>
                <p className="text-sm text-gray-600">20 janvier 2026 • 09:15</p>
              </div>
              <button className="text-[#10B981] text-sm font-medium hover:underline">
                Revoir
              </button>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-gray-400" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">Sucre blanc 50kg</p>
                <p className="text-sm text-gray-600">5 unités</p>
              </div>
              <p className="font-semibold text-gray-900">210,000 F</p>
            </div>

            <button className="w-full h-10 text-[#10B981] rounded-lg text-sm font-medium hover:bg-[#10B981]/10 transition-colors">
              Commander à nouveau
            </button>
          </div>

          {/* Disputed Order */}
          <div className="bg-white border border-red-100 rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-gray-900">Commande #TG-2301</h3>
                  <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full font-medium flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    Litige
                  </span>
                </div>
                <p className="text-sm text-gray-600">18 janvier 2026 • 16:45</p>
              </div>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
              <p className="text-sm text-red-800">
                <strong>Raison :</strong> Produit endommagé à la livraison
              </p>
              <p className="text-xs text-red-600 mt-1">
                Un agent vérifie votre réclamation (délai : 24-48h)
              </p>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 h-10 border-2 border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                Détails du litige
              </button>
              <button className="flex-1 h-10 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors">
                Annuler commande
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Price Card */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Price Card (Transparency Pricing)</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Current Best Price */}
          <div className="bg-gradient-to-br from-[#10B981] to-[#059669] text-white rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium opacity-90">Meilleur prix du jour</span>
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="font-semibold mb-2">Riz Parfumé 50kg</h3>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-4xl font-bold">29,500</span>
              <span className="text-lg opacity-90">FCFA</span>
            </div>
            <div className="space-y-2 pt-4 border-t border-white/20">
              <div className="flex justify-between text-sm">
                <span className="opacity-90">Vendeur</span>
                <span className="font-medium">Mamadou Store</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="opacity-90">Zone</span>
                <span className="font-medium">Tokoin</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="opacity-90">Validé le</span>
                <span className="font-medium">Aujourd'hui 10:30</span>
              </div>
            </div>
            <button className="w-full h-10 bg-white text-[#10B981] rounded-lg text-sm font-semibold mt-4 hover:bg-gray-100 transition-colors">
              Voir l'offre
            </button>
          </div>

          {/* Price Comparison */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-gray-600">Prix moyen</span>
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                7 vendeurs
              </span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Huile Végétale 20L</h3>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-4xl font-bold text-gray-900">48,200</span>
              <span className="text-lg text-gray-600">FCFA</span>
            </div>
            <div className="mb-4">
              <div className="flex justify-between text-xs text-gray-600 mb-2">
                <span>46,000 F</span>
                <span>51,000 F</span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#10B981] via-yellow-400 to-red-400 rounded-full relative">
                  <div className="absolute top-1/2 -translate-y-1/2 left-1/2 w-3 h-3 bg-white border-2 border-[#10B981] rounded-full"></div>
                </div>
              </div>
            </div>
            <div className="space-y-2 pt-4 border-t border-gray-200">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Prix min</span>
                <span className="font-medium text-green-600">46,000 F</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Prix max</span>
                <span className="font-medium text-red-600">51,000 F</span>
              </div>
            </div>
          </div>

          {/* Historical Price Trend */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-gray-600">Tendance 7 jours</span>
              <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +8%
              </span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Sucre Blanc 50kg</h3>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-4xl font-bold text-gray-900">42,800</span>
              <span className="text-lg text-gray-600">FCFA</span>
            </div>
            <div className="h-20 flex items-end gap-1 mb-4">
              {[65, 70, 68, 72, 85, 90, 100].map((height, i) => (
                <div key={i} className="flex-1 bg-gradient-to-t from-red-500 to-red-300 rounded-t" style={{ height: `${height}%` }} />
              ))}
            </div>
            <div className="text-sm text-gray-600 space-y-1">
              <p>• Prix il y a 7j: <span className="font-medium text-gray-900">39,600 F</span></p>
              <p className="text-xs text-red-600">⚠️ Forte hausse - Acheter maintenant peut ne pas être optimal</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <h3 className="font-semibold text-blue-900 mb-2">💡 Cards - Contexte B2B Afrique</h3>
        <ul className="text-sm text-blue-800 space-y-2">
          <li>• <strong>Prix en gros chiffres</strong> : Utiliser des tailles de police grandes (24-32px) pour faciliter la lecture rapide</li>
          <li>• <strong>Badges visuels</strong> : Statuts clairs (Vérifié, Nouveau, Stock bas) pour compenser la faible littératie</li>
          <li>• <strong>Scoring crédit visible</strong> : Transparence importante pour établir la confiance entre commerçants</li>
          <li>• <strong>Zones géographiques</strong> : Toujours afficher la localisation (Tokoin, Agoè, etc.)</li>
          <li>• <strong>Tendances de prix</strong> : Crucial pour les acheteurs B2B qui planifient leurs stocks</li>
        </ul>
      </div>
    </div>
  );
}
