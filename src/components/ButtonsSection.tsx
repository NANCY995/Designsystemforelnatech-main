import { Loader2, ShoppingCart, Heart, Share2 } from 'lucide-react';
import { useState } from 'react';

export function ButtonsSection() {
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({});

  const simulateLoading = (id: string) => {
    setLoadingStates(prev => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setLoadingStates(prev => ({ ...prev, [id]: false }));
    }, 2000);
  };

  return (
    <div className="p-6 lg:p-12 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">Boutons</h1>
        <p className="text-gray-600">
          Composants interactifs avec états clairs et zones tactiles optimisées pour mobile
        </p>
      </div>

      {/* Primary Buttons */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Primary Buttons</h2>
        <div className="bg-white border border-gray-200 rounded-xl p-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Default */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Default</p>
              <button className="w-full h-11 bg-[#10B981] text-white rounded-lg font-medium hover:bg-[#059669] transition-colors">
                Confirmer
              </button>
            </div>

            {/* Pressed */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Pressed</p>
              <button className="w-full h-11 bg-[#059669] text-white rounded-lg font-medium">
                Confirmer
              </button>
            </div>

            {/* Disabled */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Disabled</p>
              <button 
                disabled 
                className="w-full h-11 bg-gray-200 text-gray-400 rounded-lg font-medium cursor-not-allowed"
              >
                Confirmer
              </button>
            </div>

            {/* Loading */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Loading</p>
              <button 
                onClick={() => simulateLoading('primary')}
                disabled={loadingStates['primary']}
                className="w-full h-11 bg-[#10B981] text-white rounded-lg font-medium hover:bg-[#059669] transition-colors flex items-center justify-center gap-2"
              >
                {loadingStates['primary'] ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Chargement...</span>
                  </>
                ) : (
                  'Cliquer pour tester'
                )}
              </button>
            </div>
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>Usage :</strong> Actions principales (Valider commande, Payer, Envoyer)
            </p>
            <code className="text-xs text-gray-600 block mt-2">
              bg-[#10B981] hover:bg-[#059669] • h-11 (44px minimum) • rounded-lg
            </code>
          </div>
        </div>
      </div>

      {/* Secondary Buttons */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Secondary Buttons (Outline)</h2>
        <div className="bg-white border border-gray-200 rounded-xl p-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Default</p>
              <button className="w-full h-11 border-2 border-[#10B981] text-[#10B981] rounded-lg font-medium hover:bg-[#10B981]/10 transition-colors">
                Annuler
              </button>
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Pressed</p>
              <button className="w-full h-11 border-2 border-[#10B981] text-[#10B981] bg-[#10B981]/10 rounded-lg font-medium">
                Annuler
              </button>
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Disabled</p>
              <button 
                disabled
                className="w-full h-11 border-2 border-gray-300 text-gray-400 rounded-lg font-medium cursor-not-allowed"
              >
                Annuler
              </button>
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Loading</p>
              <button 
                onClick={() => simulateLoading('secondary')}
                disabled={loadingStates['secondary']}
                className="w-full h-11 border-2 border-[#10B981] text-[#10B981] rounded-lg font-medium hover:bg-[#10B981]/10 transition-colors flex items-center justify-center gap-2"
              >
                {loadingStates['secondary'] ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Chargement...</span>
                  </>
                ) : (
                  'Cliquer pour tester'
                )}
              </button>
            </div>
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>Usage :</strong> Actions secondaires (Annuler, Retour, Modifier)
            </p>
            <code className="text-xs text-gray-600 block mt-2">
              border-2 border-[#10B981] text-[#10B981] hover:bg-[#10B981]/10
            </code>
          </div>
        </div>
      </div>

      {/* Tertiary Buttons */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Tertiary Buttons (Text)</h2>
        <div className="bg-white border border-gray-200 rounded-xl p-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Default</p>
              <button className="w-full h-11 text-[#10B981] rounded-lg font-medium hover:bg-[#10B981]/10 transition-colors">
                Voir plus
              </button>
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Pressed</p>
              <button className="w-full h-11 text-[#10B981] bg-[#10B981]/10 rounded-lg font-medium">
                Voir plus
              </button>
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Disabled</p>
              <button 
                disabled
                className="w-full h-11 text-gray-400 rounded-lg font-medium cursor-not-allowed"
              >
                Voir plus
              </button>
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Loading</p>
              <button 
                onClick={() => simulateLoading('tertiary')}
                disabled={loadingStates['tertiary']}
                className="w-full h-11 text-[#10B981] rounded-lg font-medium hover:bg-[#10B981]/10 transition-colors flex items-center justify-center gap-2"
              >
                {loadingStates['tertiary'] ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  'Cliquer pour tester'
                )}
              </button>
            </div>
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>Usage :</strong> Actions tertiaires (Liens, actions non-critiques)
            </p>
            <code className="text-xs text-gray-600 block mt-2">
              text-[#10B981] hover:bg-[#10B981]/10
            </code>
          </div>
        </div>
      </div>

      {/* Payment Method Buttons */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Boutons de Paiement Locaux</h2>
        <div className="bg-white border border-gray-200 rounded-xl p-8">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Flooz */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Flooz (Moov)</p>
              <button className="w-full h-12 bg-[#00A859] text-white rounded-lg font-medium hover:bg-[#008A48] transition-colors flex items-center justify-center gap-2">
                <div className="w-6 h-6 bg-white rounded flex items-center justify-center text-[#00A859] font-bold text-sm">
                  F
                </div>
                Payer avec Flooz
              </button>
            </div>

            {/* T-Money */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">T-Money (Togocom)</p>
              <button className="w-full h-12 bg-[#FF6B00] text-white rounded-lg font-medium hover:bg-[#E66000] transition-colors flex items-center justify-center gap-2">
                <div className="w-6 h-6 bg-white rounded flex items-center justify-center text-[#FF6B00] font-bold text-sm">
                  T
                </div>
                Payer avec T-Money
              </button>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-900">
              <strong>💡 Astuce :</strong> Les couleurs correspondent aux services de paiement mobile locaux. 
              Cela crée une familiarité immédiate pour les utilisateurs togolais.
            </p>
          </div>
        </div>
      </div>

      {/* Icon Buttons */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Icon Buttons</h2>
        <div className="bg-white border border-gray-200 rounded-xl p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="text-sm font-medium text-gray-700 mb-3">Primary</p>
              <button className="mx-auto w-11 h-11 bg-[#10B981] text-white rounded-lg hover:bg-[#059669] transition-colors flex items-center justify-center">
                <ShoppingCart className="w-5 h-5" />
              </button>
            </div>

            <div className="text-center">
              <p className="text-sm font-medium text-gray-700 mb-3">Secondary</p>
              <button className="mx-auto w-11 h-11 border-2 border-[#10B981] text-[#10B981] rounded-lg hover:bg-[#10B981]/10 transition-colors flex items-center justify-center">
                <Heart className="w-5 h-5" />
              </button>
            </div>

            <div className="text-center">
              <p className="text-sm font-medium text-gray-700 mb-3">Tertiary</p>
              <button className="mx-auto w-11 h-11 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center">
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            <div className="text-center">
              <p className="text-sm font-medium text-gray-700 mb-3">Disabled</p>
              <button 
                disabled
                className="mx-auto w-11 h-11 bg-gray-200 text-gray-400 rounded-lg cursor-not-allowed flex items-center justify-center"
              >
                <ShoppingCart className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>Zone tactile :</strong> 44x44px minimum (w-11 h-11) pour une interaction confortable sur mobile
            </p>
          </div>
        </div>
      </div>

      {/* Size Variants */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Variantes de Taille</h2>
        <div className="bg-white border border-gray-200 rounded-xl p-8">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Large (48px) - Recommandé pour actions principales</p>
              <button className="h-12 px-6 bg-[#10B981] text-white rounded-lg font-medium hover:bg-[#059669] transition-colors">
                Commander maintenant
              </button>
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Medium (44px) - Standard</p>
              <button className="h-11 px-5 bg-[#10B981] text-white rounded-lg font-medium hover:bg-[#059669] transition-colors">
                Ajouter au panier
              </button>
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Small (36px) - Actions secondaires compactes</p>
              <button className="h-9 px-4 text-sm bg-[#10B981] text-white rounded-lg font-medium hover:bg-[#059669] transition-colors">
                Voir détails
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
        <h3 className="font-semibold text-yellow-900 mb-2">⚠️ Recommandations Mobiles</h3>
        <ul className="text-sm text-yellow-800 space-y-2">
          <li>• <strong>Hauteur minimale</strong> : 44px (Apple) ou 48px (Material Design) pour les actions principales</li>
          <li>• <strong>Padding horizontal</strong> : Au moins 16px pour éviter que le texte touche les bords</li>
          <li>• <strong>États de loading</strong> : Toujours afficher un indicateur pour les actions async</li>
          <li>• <strong>Boutons de paiement</strong> : Utiliser les couleurs officielles (Flooz vert, T-Money orange)</li>
          <li>• <strong>Feedback tactile</strong> : Changer visuellement l'état au toucher (pas d'hover sur mobile)</li>
        </ul>
      </div>
    </div>
  );
}
