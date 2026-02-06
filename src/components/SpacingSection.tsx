export function SpacingSection() {
  const spacingScale = [
    { token: '--space-1', value: '0.25rem', pixels: '4px', usage: 'Micro-espacements, bordures internes' },
    { token: '--space-2', value: '0.5rem', pixels: '8px', usage: 'Petits gaps, padding minimal' },
    { token: '--space-3', value: '0.75rem', pixels: '12px', usage: 'Spacing entre éléments liés' },
    { token: '--space-4', value: '1rem', pixels: '16px', usage: 'Padding standard, gaps réguliers' },
    { token: '--space-6', value: '1.5rem', pixels: '24px', usage: 'Sections, cards padding' },
    { token: '--space-8', value: '2rem', pixels: '32px', usage: 'Grandes sections, marges importantes' },
    { token: '--space-12', value: '3rem', pixels: '48px', usage: 'Séparations majeures' },
  ];

  return (
    <div className="p-6 lg:p-12 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">Espacements</h1>
        <p className="text-gray-600">
          Système basé sur une échelle de 4px pour une cohérence et un alignement pixel-perfect
        </p>
      </div>

      {/* Spacing Scale */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Échelle d'espacement</h2>
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          {spacingScale.map((space, index) => (
            <div 
              key={space.token}
              className={`p-6 ${index !== spacingScale.length - 1 ? 'border-b border-gray-200' : ''}`}
            >
              <div className="grid md:grid-cols-12 gap-4 items-center">
                <div className="md:col-span-3">
                  <code className="text-sm text-[#10B981] font-mono bg-green-50 px-2 py-1 rounded">
                    {space.token}
                  </code>
                </div>
                <div className="md:col-span-3">
                  <div className="flex items-center gap-2">
                    <div 
                      className="bg-[#10B981] h-8"
                      style={{ width: space.value }}
                    />
                    <span className="font-mono text-sm text-gray-600">
                      {space.value} ({space.pixels})
                    </span>
                  </div>
                </div>
                <div className="md:col-span-6">
                  <p className="text-sm text-gray-600">{space.usage}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Visual Examples */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Applications pratiques</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* Card Spacing Example */}
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-3">Card avec espacements standards</h3>
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-12 h-12 bg-[#10B981] rounded-lg flex items-center justify-center text-white font-semibold">
                  MA
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Mamadou Store</h4>
                  <p className="text-sm text-gray-600">Lomé, Tokoin</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Produits disponibles</span>
                  <span className="font-semibold text-gray-900">248</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Note vendeur</span>
                  <span className="font-semibold text-gray-900">4.8/5</span>
                </div>
              </div>
              <button className="w-full mt-4 bg-[#10B981] text-white py-2 rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors">
                Voir les produits
              </button>
            </div>
            <div className="mt-2 text-xs text-gray-500 space-y-1">
              <p>• Padding card : <code className="bg-gray-100 px-1 rounded">--space-6 (24px)</code></p>
              <p>• Gap entre éléments : <code className="bg-gray-100 px-1 rounded">--space-3 (12px)</code></p>
              <p>• Margin bouton : <code className="bg-gray-100 px-1 rounded">--space-4 (16px)</code></p>
            </div>
          </div>

          {/* List Spacing Example */}
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-3">Liste avec séparateurs</h3>
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              {['Riz parfumé 50kg', 'Huile végétale 20L', 'Sucre blanc 50kg'].map((item, i) => (
                <div 
                  key={item}
                  className={`p-4 flex items-center justify-between ${i !== 2 ? 'border-b border-gray-200' : ''}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg" />
                    <div>
                      <p className="font-medium text-gray-900">{item}</p>
                      <p className="text-sm text-gray-500">Stock disponible</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-[#10B981]">
                    {(25000 + i * 5000).toLocaleString()} F
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-2 text-xs text-gray-500 space-y-1">
              <p>• Padding item : <code className="bg-gray-100 px-1 rounded">--space-4 (16px)</code></p>
              <p>• Gap icon-text : <code className="bg-gray-100 px-1 rounded">--space-3 (12px)</code></p>
            </div>
          </div>
        </div>
      </div>

      {/* Touch Targets */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Zones tactiles (Touch Targets)</h2>
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-11 h-11 bg-[#10B981] text-white rounded-lg mb-3">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="font-semibold text-gray-900 mb-1">Minimum 44px</p>
              <p className="text-sm text-gray-600">Boutons principaux</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-10 h-10 bg-gray-200 text-gray-700 rounded-lg mb-3">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <p className="font-semibold text-gray-900 mb-1">40px recommandé</p>
              <p className="text-sm text-gray-600">Boutons secondaires</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-8 h-8 bg-gray-100 text-gray-600 rounded-lg mb-3">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <p className="font-semibold text-gray-900 mb-1">32px minimum</p>
              <p className="text-sm text-gray-600">Icônes interactives</p>
            </div>
          </div>
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-900">
              <strong>Note :</strong> En Afrique de l'Ouest, beaucoup d'utilisateurs ont des mains plus grandes. 
              Privilégier 48px pour les actions principales améliore l'expérience.
            </p>
          </div>
        </div>
      </div>

      {/* Grid System */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Système de grille mobile</h2>
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="mb-4">
            <h3 className="font-semibold text-gray-900 mb-2">Layout 5-6" (écrans Android moyens)</h3>
            <div className="grid grid-cols-12 gap-2 mb-4">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="bg-[#10B981]/20 border border-[#10B981] h-12 rounded flex items-center justify-center text-xs text-[#059669] font-medium">
                  {i + 1}
                </div>
              ))}
            </div>
            <div className="text-sm text-gray-600 space-y-1">
              <p>• <strong>Marges</strong> : 16px (--space-4)</p>
              <p>• <strong>Gutters</strong> : 8px (--space-2)</p>
              <p>• <strong>Colonnes</strong> : 12 colonnes flexibles</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-6">
        <h3 className="font-semibold text-green-900 mb-2">✅ Bonnes pratiques</h3>
        <ul className="text-sm text-green-800 space-y-2">
          <li>• Utiliser des multiples de 4px pour tous les espacements</li>
          <li>• Zones tactiles minimales de 44x44px pour les boutons principaux</li>
          <li>• Padding généreux dans les cards pour faciliter la lecture</li>
          <li>• Espacement vertical suffisant entre sections (24-32px minimum)</li>
          <li>• Éviter les espacements impairs qui rendent l'alignement difficile</li>
        </ul>
      </div>
    </div>
  );
}
