export function TypographySection() {
  const typeScale = [
    { name: 'H1', size: '1.75rem', pixels: '28px', usage: 'Titres d\'écran principaux', weight: 'SemiBold' },
    { name: 'H2', size: '1.5rem', pixels: '24px', usage: 'Titres de section', weight: 'SemiBold' },
    { name: 'H3', size: '1.25rem', pixels: '20px', usage: 'Titres de card', weight: 'Medium' },
    { name: 'H4', size: '1.125rem', pixels: '18px', usage: 'Sous-sections', weight: 'Medium' },
    { name: 'Body L', size: '1rem', pixels: '16px', usage: 'Paragraphes, contenu principal', weight: 'Regular' },
    { name: 'Body M', size: '0.875rem', pixels: '14px', usage: 'Texte secondaire, descriptions', weight: 'Regular' },
    { name: 'Body S', size: '0.75rem', pixels: '12px', usage: 'Captions, labels, métadonnées', weight: 'Regular' },
  ];

  const fontWeights = [
    { name: 'Regular', value: '400', usage: 'Corps de texte' },
    { name: 'Medium', value: '500', usage: 'Emphasis modéré' },
    { name: 'SemiBold', value: '600', usage: 'Titres, boutons' },
  ];

  return (
    <div className="p-6 lg:p-12 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">Typographie</h1>
        <p className="text-gray-600">
          Système basé sur Inter avec échelle modulaire pour une lisibilité optimale sur petits écrans
        </p>
      </div>

      {/* Font Family */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Police de caractères</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-[#10B981] text-white text-xs rounded-full mb-2">
                Principale
              </span>
              <h3 className="text-2xl font-semibold mb-1" style={{ fontFamily: 'Inter' }}>Inter</h3>
              <p className="text-sm text-gray-600">Headings & Body text</p>
            </div>
            <div className="text-4xl" style={{ fontFamily: 'Inter' }}>
              AaBbCcDd 123
            </div>
            <p className="text-sm text-gray-500 mt-4">
              Excellente lisibilité, support complet des caractères français et symboles monétaires (FCFA)
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-gray-300 text-gray-700 text-xs rounded-full mb-2">
                Fallback
              </span>
              <h3 className="text-2xl font-semibold mb-1" style={{ fontFamily: 'system-ui' }}>System Sans-serif</h3>
              <p className="text-sm text-gray-600">Système par défaut</p>
            </div>
            <div className="text-4xl" style={{ fontFamily: 'system-ui' }}>
              AaBbCcDd 123
            </div>
            <p className="text-sm text-gray-500 mt-4">
              Utilisé si Inter n'est pas disponible, réduit la latence de chargement
            </p>
          </div>
        </div>
      </div>

      {/* Type Scale */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Échelle typographique</h2>
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          {typeScale.map((type, index) => (
            <div 
              key={type.name} 
              className={`p-6 ${index !== typeScale.length - 1 ? 'border-b border-gray-200' : ''}`}
            >
              <div className="grid md:grid-cols-12 gap-4 items-center">
                <div className="md:col-span-2">
                  <span className="font-mono text-sm text-gray-500">{type.name}</span>
                </div>
                <div className="md:col-span-6">
                  <p 
                    style={{ 
                      fontSize: type.size,
                      fontWeight: type.weight === 'Regular' ? 400 : type.weight === 'Medium' ? 500 : 600
                    }}
                    className="text-gray-900"
                  >
                    Prix du jour: 25,000 FCFA
                  </p>
                </div>
                <div className="md:col-span-4 text-sm text-gray-600">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono">{type.size} ({type.pixels})</span>
                    <span className="text-xs">{type.weight} • {type.usage}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Font Weights */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Graisses de police</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {fontWeights.map((weight) => (
            <div key={weight.name} className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="mb-3">
                <span className="font-mono text-sm text-gray-500">{weight.value}</span>
                <h3 className="text-lg font-semibold text-gray-900">{weight.name}</h3>
              </div>
              <p 
                className="text-2xl mb-2"
                style={{ fontWeight: parseInt(weight.value) }}
              >
                Elna Tech
              </p>
              <p className="text-sm text-gray-600">{weight.usage}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Examples in Context */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Exemples en contexte</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {/* Product Card Example */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <span className="text-xs text-gray-500 uppercase tracking-wide">Product Card</span>
            <h3 className="text-xl font-semibold text-gray-900 mt-2 mb-1">Riz Parfumé 50kg</h3>
            <p className="text-sm text-gray-600 mb-3">Qualité premium, import Thaïlande</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-semibold text-[#10B981]">35,000</span>
              <span className="text-sm text-gray-500">FCFA / sac</span>
            </div>
          </div>

          {/* Transaction Example */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <span className="text-xs text-gray-500 uppercase tracking-wide">Transaction</span>
            <h3 className="text-xl font-semibold text-gray-900 mt-2 mb-1">Commande #TG-2451</h3>
            <div className="space-y-2 mt-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Montant total</span>
                <span className="font-semibold">175,000 FCFA</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Statut</span>
                <span className="text-[#10B981] font-medium">En livraison</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
        <h3 className="font-semibold text-yellow-900 mb-2">⚡ Optimisations Mobile</h3>
        <ul className="text-sm text-yellow-800 space-y-2">
          <li>• <strong>Taille minimale</strong> : 12px pour assurer la lisibilité sur petits écrans</li>
          <li>• <strong>Line-height</strong> : 1.5 pour le body text (améliore la lecture en français)</li>
          <li>• <strong>Pas de polices custom lourdes</strong> : Utilisation d'Inter ou system fonts pour réduire le poids</li>
          <li>• <strong>Nombres clairement distinguables</strong> : Important pour les montants financiers (0 vs O)</li>
        </ul>
      </div>
    </div>
  );
}
