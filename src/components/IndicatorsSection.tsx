import { CheckCircle, AlertTriangle, Info, XCircle, Star, TrendingUp, TrendingDown, Minus } from 'lucide-react';

export function IndicatorsSection() {
  return (
    <div className="p-6 lg:p-12 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">Indicateurs & Badges</h1>
        <p className="text-gray-600">
          Éléments visuels pour communiquer statuts, scores et métriques importantes
        </p>
      </div>

      {/* Status Badges */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Status Badges</h2>
        <div className="bg-white border border-gray-200 rounded-xl p-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Success */}
            <div className="text-center">
              <p className="text-sm font-medium text-gray-700 mb-3">Success</p>
              <div className="flex flex-col items-center gap-3">
                <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium">
                  <CheckCircle className="w-4 h-4" />
                  Livré
                </span>
                <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium">
                  <CheckCircle className="w-4 h-4" />
                  Vérifié
                </span>
                <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium">
                  <CheckCircle className="w-4 h-4" />
                  Paiement reçu
                </span>
              </div>
            </div>

            {/* Warning */}
            <div className="text-center">
              <p className="text-sm font-medium text-gray-700 mb-3">Warning</p>
              <div className="flex flex-col items-center gap-3">
                <span className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-700 px-3 py-1.5 rounded-full text-sm font-medium">
                  <AlertTriangle className="w-4 h-4" />
                  Stock bas
                </span>
                <span className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-700 px-3 py-1.5 rounded-full text-sm font-medium">
                  <AlertTriangle className="w-4 h-4" />
                  En attente
                </span>
                <span className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-700 px-3 py-1.5 rounded-full text-sm font-medium">
                  <AlertTriangle className="w-4 h-4" />
                  Retard livraison
                </span>
              </div>
            </div>

            {/* Info */}
            <div className="text-center">
              <p className="text-sm font-medium text-gray-700 mb-3">Info</p>
              <div className="flex flex-col items-center gap-3">
                <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full text-sm font-medium">
                  <Info className="w-4 h-4" />
                  Nouveau
                </span>
                <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full text-sm font-medium">
                  <Info className="w-4 h-4" />
                  En livraison
                </span>
                <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full text-sm font-medium">
                  <Info className="w-4 h-4" />
                  Promo active
                </span>
              </div>
            </div>

            {/* Error/Danger */}
            <div className="text-center">
              <p className="text-sm font-medium text-gray-700 mb-3">Error</p>
              <div className="flex flex-col items-center gap-3">
                <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 px-3 py-1.5 rounded-full text-sm font-medium">
                  <XCircle className="w-4 h-4" />
                  Annulé
                </span>
                <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 px-3 py-1.5 rounded-full text-sm font-medium">
                  <XCircle className="w-4 h-4" />
                  Litige
                </span>
                <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 px-3 py-1.5 rounded-full text-sm font-medium">
                  <XCircle className="w-4 h-4" />
                  Rupture stock
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <code className="text-xs text-gray-700">
              Structure : bg-{`{color}`}-100 text-{`{color}`}-700 • Icon + Text • Rounded-full • px-3 py-1.5
            </code>
          </div>
        </div>
      </div>

      {/* Notification Badges */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Notification Badges (Compteurs)</h2>
        <div className="bg-white border border-gray-200 rounded-xl p-8">
          <div className="flex flex-wrap items-center gap-8 justify-center">
            {/* Small dot badge */}
            <div className="text-center">
              <div className="relative inline-block">
                <div className="w-12 h-12 bg-gray-200 rounded-xl flex items-center justify-center">
                  <Info className="w-6 h-6 text-gray-600" />
                </div>
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />
              </div>
              <p className="text-xs text-gray-600 mt-2">Dot (présence)</p>
            </div>

            {/* Number badge small */}
            <div className="text-center">
              <div className="relative inline-block">
                <div className="w-12 h-12 bg-gray-200 rounded-xl flex items-center justify-center">
                  <Info className="w-6 h-6 text-gray-600" />
                </div>
                <span className="absolute -top-1 -right-1 min-w-[20px] h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center px-1.5 border-2 border-white">
                  5
                </span>
              </div>
              <p className="text-xs text-gray-600 mt-2">Nombre (1-9)</p>
            </div>

            {/* Number badge large */}
            <div className="text-center">
              <div className="relative inline-block">
                <div className="w-12 h-12 bg-gray-200 rounded-xl flex items-center justify-center">
                  <Info className="w-6 h-6 text-gray-600" />
                </div>
                <span className="absolute -top-1 -right-1 min-w-[24px] h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center px-1.5 border-2 border-white">
                  99+
                </span>
              </div>
              <p className="text-xs text-gray-600 mt-2">99+ (overflow)</p>
            </div>

            {/* Green notification */}
            <div className="text-center">
              <div className="relative inline-block">
                <div className="w-12 h-12 bg-gray-200 rounded-xl flex items-center justify-center">
                  <Info className="w-6 h-6 text-gray-600" />
                </div>
                <span className="absolute -top-1 -right-1 min-w-[20px] h-5 bg-[#10B981] text-white text-xs font-bold rounded-full flex items-center justify-center px-1.5 border-2 border-white">
                  3
                </span>
              </div>
              <p className="text-xs text-gray-600 mt-2">Success count</p>
            </div>
          </div>
        </div>
      </div>

      {/* Rating Stars */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Rating Stars (Évaluations)</h2>
        <div className="bg-white border border-gray-200 rounded-xl p-8">
          <div className="space-y-6">
            {/* Different ratings */}
            {[
              { rating: 5, count: 142, label: 'Excellent vendeur' },
              { rating: 4.8, count: 89, label: 'Très bon' },
              { rating: 4, count: 23, label: 'Bon' },
              { rating: 3.2, count: 8, label: 'Moyen' },
              { rating: 2, count: 2, label: 'Faible' },
            ].map((item) => {
              const fullStars = Math.floor(item.rating);
              const hasHalfStar = item.rating % 1 >= 0.5;
              
              return (
                <div key={item.rating} className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < fullStars
                            ? 'fill-yellow-400 text-yellow-400'
                            : i === fullStars && hasHalfStar
                            ? 'fill-yellow-400 text-yellow-400 opacity-50'
                            : 'fill-gray-200 text-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-semibold text-gray-900 w-12">{item.rating}</span>
                  <span className="text-sm text-gray-600">({item.count} avis)</span>
                  <span className="text-sm text-gray-500 ml-auto">{item.label}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
            <p className="text-sm text-yellow-900">
              <strong>💡 Contexte :</strong> Les étoiles sont universellement comprises même avec faible littératie. 
              Afficher le nombre d'avis renforce la crédibilité.
            </p>
          </div>
        </div>
      </div>

      {/* Credit Score Indicators */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Score Crédit (0-100)</h2>
        <div className="bg-white border border-gray-200 rounded-xl p-8">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Excellent Score */}
            <div className="border-2 border-green-200 rounded-xl p-6 bg-green-50">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-green-900">Score Crédit</span>
                <span className="text-xs bg-green-200 text-green-800 px-2 py-1 rounded-full font-semibold">
                  A+
                </span>
              </div>
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-5xl font-bold text-green-900">92</span>
                <span className="text-lg text-green-700">/100</span>
              </div>
              <div className="w-full h-2 bg-green-200 rounded-full overflow-hidden mb-3">
                <div className="h-full bg-green-600 rounded-full" style={{ width: '92%' }} />
              </div>
              <p className="text-sm text-green-800">
                Excellent historique de paiement
              </p>
            </div>

            {/* Good Score */}
            <div className="border-2 border-blue-200 rounded-xl p-6 bg-blue-50">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-blue-900">Score Crédit</span>
                <span className="text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded-full font-semibold">
                  B+
                </span>
              </div>
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-5xl font-bold text-blue-900">78</span>
                <span className="text-lg text-blue-700">/100</span>
              </div>
              <div className="w-full h-2 bg-blue-200 rounded-full overflow-hidden mb-3">
                <div className="h-full bg-blue-600 rounded-full" style={{ width: '78%' }} />
              </div>
              <p className="text-sm text-blue-800">
                Bon profil, quelques retards
              </p>
            </div>

            {/* Risk Score */}
            <div className="border-2 border-orange-200 rounded-xl p-6 bg-orange-50">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-orange-900">Score Crédit</span>
                <span className="text-xs bg-orange-200 text-orange-800 px-2 py-1 rounded-full font-semibold">
                  C
                </span>
              </div>
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-5xl font-bold text-orange-900">45</span>
                <span className="text-lg text-orange-700">/100</span>
              </div>
              <div className="w-full h-2 bg-orange-200 rounded-full overflow-hidden mb-3">
                <div className="h-full bg-orange-600 rounded-full" style={{ width: '45%' }} />
              </div>
              <p className="text-sm text-orange-800">
                Risque élevé - paiement comptant requis
              </p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-900">
              <strong>💡 Innovation B2B :</strong> Le scoring crédit permet aux vendeurs d'évaluer le risque et d'offrir 
              des délais de paiement aux acheteurs fiables. Clé pour structurer le commerce informel.
            </p>
          </div>
        </div>
      </div>

      {/* Progress Bars */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Progress Bars (Barres de Progression)</h2>
        <div className="bg-white border border-gray-200 rounded-xl p-8">
          <div className="space-y-6 max-w-2xl">
            {/* Order Progress */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium text-gray-700">Livraison en cours</span>
                <span className="text-gray-600">75%</span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-[#10B981] rounded-full transition-all duration-500" style={{ width: '75%' }} />
              </div>
            </div>

            {/* Stock Level - High */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium text-gray-700">Stock disponible</span>
                <span className="text-green-600 font-semibold">85 unités</span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-green-500 rounded-full" style={{ width: '85%' }} />
              </div>
            </div>

            {/* Stock Level - Medium */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium text-gray-700">Stock disponible</span>
                <span className="text-yellow-600 font-semibold">28 unités</span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-yellow-500 rounded-full" style={{ width: '28%' }} />
              </div>
            </div>

            {/* Stock Level - Low */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium text-gray-700">Stock disponible</span>
                <span className="text-red-600 font-semibold">3 unités</span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-red-500 rounded-full" style={{ width: '3%' }} />
              </div>
            </div>

            {/* Multi-segment Progress */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium text-gray-700">Objectif mensuel</span>
                <span className="text-gray-600">2,450,000 / 3,000,000 FCFA</span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden flex">
                <div className="h-full bg-[#10B981]" style={{ width: '60%' }} />
                <div className="h-full bg-[#34D399]" style={{ width: '22%' }} />
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Confirmées: 60%</span>
                <span>En attente: 22%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Price Trend Indicators */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Indicateurs de Tendance Prix</h2>
        <div className="bg-white border border-gray-200 rounded-xl p-8">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Price Up */}
            <div className="border border-red-200 rounded-xl p-6 bg-red-50">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900">Huile Végétale</h3>
                <div className="flex items-center gap-1 text-red-600">
                  <TrendingUp className="w-5 h-5" />
                  <span className="font-bold text-lg">+12%</span>
                </div>
              </div>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-2xl font-bold text-gray-900">52,000</span>
                <span className="text-sm text-gray-600">FCFA</span>
              </div>
              <p className="text-xs text-red-700">
                Prix en hausse cette semaine
              </p>
            </div>

            {/* Price Down */}
            <div className="border border-green-200 rounded-xl p-6 bg-green-50">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900">Riz Parfumé</h3>
                <div className="flex items-center gap-1 text-green-600">
                  <TrendingDown className="w-5 h-5" />
                  <span className="font-bold text-lg">-8%</span>
                </div>
              </div>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-2xl font-bold text-gray-900">28,000</span>
                <span className="text-sm text-gray-600">FCFA</span>
              </div>
              <p className="text-xs text-green-700">
                Prix en baisse - bon moment d'acheter
              </p>
            </div>

            {/* Price Stable */}
            <div className="border border-gray-200 rounded-xl p-6 bg-gray-50">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900">Sucre Blanc</h3>
                <div className="flex items-center gap-1 text-gray-600">
                  <Minus className="w-5 h-5" />
                  <span className="font-bold text-lg">0%</span>
                </div>
              </div>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-2xl font-bold text-gray-900">42,000</span>
                <span className="text-sm text-gray-600">FCFA</span>
              </div>
              <p className="text-xs text-gray-700">
                Prix stable depuis 2 semaines
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Verification Badges */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Badges de Vérification</h2>
        <div className="bg-white border border-gray-200 rounded-xl p-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 relative">
                <span className="text-3xl">👤</span>
                <div className="absolute bottom-0 right-0 w-7 h-7 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
              </div>
              <p className="font-semibold text-gray-900 mb-1">Identité vérifiée</p>
              <p className="text-xs text-gray-600">Document validé par agent</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3 relative">
                <span className="text-3xl">🏪</span>
                <div className="absolute bottom-0 right-0 w-7 h-7 bg-green-500 rounded-full flex items-center justify-center border-2 border-white">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
              </div>
              <p className="font-semibold text-gray-900 mb-1">Commerce vérifié</p>
              <p className="text-xs text-gray-600">Visite terrain effectuée</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3 relative">
                <span className="text-3xl">⭐</span>
                <div className="absolute bottom-0 right-0 w-7 h-7 bg-yellow-500 rounded-full flex items-center justify-center border-2 border-white">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
              </div>
              <p className="font-semibold text-gray-900 mb-1">Vendeur Premium</p>
              <p className="text-xs text-gray-600">+50 transactions réussies</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3 relative">
                <span className="text-3xl">🎖️</span>
                <div className="absolute bottom-0 right-0 w-7 h-7 bg-purple-500 rounded-full flex items-center justify-center border-2 border-white">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
              </div>
              <p className="font-semibold text-gray-900 mb-1">Top Rated</p>
              <p className="text-xs text-gray-600">Note 4.8+ sur 6 mois</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-6">
        <h3 className="font-semibold text-green-900 mb-2">✅ Principes des Indicateurs</h3>
        <ul className="text-sm text-green-800 space-y-2">
          <li>• <strong>Couleurs sémantiques</strong> : Vert = positif, Rouge = négatif, Jaune = attention, Bleu = info</li>
          <li>• <strong>Icônes + Texte</strong> : Ne jamais compter uniquement sur la couleur (accessibilité)</li>
          <li>• <strong>Scores visibles</strong> : Le scoring crédit est central dans Elna Tech pour créer la confiance</li>
          <li>• <strong>Tendances prix</strong> : Aide les commerçants à optimiser leurs achats (data-driven decisions)</li>
          <li>• <strong>Badges de vérification</strong> : Essentiels pour établir la confiance dans un marché informel</li>
        </ul>
      </div>
    </div>
  );
}
