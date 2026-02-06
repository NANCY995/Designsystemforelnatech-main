export function ColorSection() {
  const colorGroups = [
    {
      name: 'Primary',
      description: 'Couleur principale - Vert pour la confiance et l\'argent',
      colors: [
        { name: 'Main', value: '#10B981', usage: 'Boutons primaires, accents' },
        { name: 'Dark', value: '#059669', usage: 'Hover states, emphasis' },
        { name: 'Light', value: '#34D399', usage: 'Backgrounds légers' },
      ],
    },
    {
      name: 'Secondary',
      description: 'Couleurs spécifiques aux services de paiement locaux',
      colors: [
        { name: 'Flooz', value: '#00A859', usage: 'Paiements Flooz' },
        { name: 'T-Money', value: '#FF6B00', usage: 'Paiements T-Money' },
        { name: 'Neutral', value: '#6B7280', usage: 'Éléments secondaires' },
      ],
    },
    {
      name: 'Background',
      description: 'Couleurs de fond pour différents niveaux hiérarchiques',
      colors: [
        { name: 'Light', value: '#FFFFFF', usage: 'Fond principal, cards' },
        { name: 'Card', value: '#F9FAFB', usage: 'Cards secondaires' },
        { name: 'App', value: '#F3F4F6', usage: 'Fond de l\'app' },
      ],
    },
    {
      name: 'Text',
      description: 'Hiérarchie typographique par contraste',
      colors: [
        { name: 'Primary', value: '#111827', usage: 'Titres, texte principal' },
        { name: 'Secondary', value: '#6B7280', usage: 'Texte secondaire' },
        { name: 'Disabled', value: '#9CA3AF', usage: 'Éléments désactivés' },
      ],
    },
    {
      name: 'Status',
      description: 'Feedback système et états',
      colors: [
        { name: 'Success', value: '#10B981', usage: 'Succès, confirmations' },
        { name: 'Warning', value: '#F59E0B', usage: 'Avertissements' },
        { name: 'Error', value: '#EF4444', usage: 'Erreurs, dangers' },
        { name: 'Info', value: '#3B82F6', usage: 'Informations' },
      ],
    },
  ];

  return (
    <div className="p-6 lg:p-12 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">Palette de Couleurs</h1>
        <p className="text-gray-600">
          Couleurs adaptées au contexte ouest-africain, optimisées pour la lisibilité sur écrans moyens et économie de batterie
        </p>
      </div>

      <div className="space-y-12">
        {colorGroups.map((group) => (
          <div key={group.name}>
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-1">{group.name}</h2>
              <p className="text-sm text-gray-600">{group.description}</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {group.colors.map((color) => (
                <div key={color.name} className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <div 
                    className="h-32 flex items-center justify-center"
                    style={{ backgroundColor: color.value }}
                  >
                    <div className="text-center">
                      <div className="text-white font-mono text-sm bg-black/20 px-3 py-1 rounded backdrop-blur-sm">
                        {color.value}
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-1">{color.name}</h3>
                    <p className="text-sm text-gray-600">{color.usage}</p>
                    <div className="mt-3 flex gap-2">
                      <button
                        onClick={() => navigator.clipboard.writeText(color.value)}
                        className="text-xs px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded transition-colors"
                      >
                        Copier HEX
                      </button>
                      <button
                        onClick={() => {
                          const rgb = hexToRgb(color.value);
                          navigator.clipboard.writeText(`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`);
                        }}
                        className="text-xs px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded transition-colors"
                      >
                        Copier RGB
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-blue-50 border border-blue-200 rounded-xl p-6">
        <h3 className="font-semibold text-blue-900 mb-2">💡 Considérations de Contexte</h3>
        <ul className="text-sm text-blue-800 space-y-2">
          <li>• <strong>Contraste élevé</strong> : Optimisé pour la lisibilité en plein soleil</li>
          <li>• <strong>Couleurs Flooz/T-Money</strong> : Familiarité avec les services de paiement mobile locaux</li>
          <li>• <strong>Vert dominant</strong> : Symbole de confiance et d'argent dans la culture locale</li>
          <li>• <strong>États système clairs</strong> : Important pour les utilisateurs avec faible littératie numérique</li>
        </ul>
      </div>
    </div>
  );
}

function hexToRgb(hex: string) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : { r: 0, g: 0, b: 0 };
}
