import { Home, Search, ShoppingCart, User, Plus, ChevronLeft, Bell, Menu, TrendingUp } from 'lucide-react';
import { useState } from 'react';

export function NavigationSection() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="p-6 lg:p-12 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">Navigation</h1>
        <p className="text-gray-600">
          Patterns de navigation optimisés pour une utilisation mobile one-handed
        </p>
      </div>

      {/* Bottom Tab Bar */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Bottom Tab Bar</h2>
        <div className="bg-gray-100 rounded-2xl p-8">
          <p className="text-sm text-gray-600 mb-6">
            Navigation principale positionnée en bas pour faciliter l'accès au pouce (zone de confort mobile)
          </p>
          
          {/* Mobile Preview */}
          <div className="max-w-sm mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-8 border-gray-900">
              {/* Phone Screen Content */}
              <div className="h-96 bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center">
                <p className="text-gray-400 text-sm">Contenu de la page</p>
              </div>
              
              {/* Bottom Navigation */}
              <div className="bg-white border-t border-gray-200 px-2 py-2">
                <div className="flex items-center justify-around">
                  {[
                    { id: 'home', icon: Home, label: 'Accueil' },
                    { id: 'search', icon: Search, label: 'Recherche' },
                    { id: 'prices', icon: TrendingUp, label: 'Prix' },
                    { id: 'cart', icon: ShoppingCart, label: 'Panier', badge: 3 },
                    { id: 'profile', icon: User, label: 'Profil' },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${
                          isActive ? 'bg-[#10B981]/10' : 'hover:bg-gray-100'
                        }`}
                      >
                        <div className="relative">
                          <Icon 
                            className={`w-6 h-6 ${isActive ? 'text-[#10B981]' : 'text-gray-500'}`}
                            strokeWidth={isActive ? 2.5 : 2}
                          />
                          {tab.badge && (
                            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                              {tab.badge}
                            </span>
                          )}
                        </div>
                        <span className={`text-xs ${isActive ? 'text-[#10B981] font-semibold' : 'text-gray-600'}`}>
                          {tab.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-4 p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-green-800">
                <strong>✓ Zone de confort :</strong> Positionnement bas pour accès facile au pouce sur écrans 5-6"
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Header with Back Button */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Header avec Back Button</h2>
        <div className="space-y-4">
          {/* Simple Header */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors">
                <ChevronLeft className="w-6 h-6 text-gray-700" />
              </button>
              <h2 className="font-semibold text-gray-900">Détails du produit</h2>
              <div className="w-10" /> {/* Spacer for centering */}
            </div>
            <div className="p-6 text-center text-gray-400 text-sm">
              Contenu de la page
            </div>
          </div>

          {/* Header with Actions */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors">
                <ChevronLeft className="w-6 h-6 text-gray-700" />
              </button>
              <h2 className="font-semibold text-gray-900">Ma commande</h2>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors relative">
                <Bell className="w-5 h-5 text-gray-700" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
            </div>
            <div className="p-6 text-center text-gray-400 text-sm">
              Contenu de la page
            </div>
          </div>

          {/* Header with Menu */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors">
                <Menu className="w-6 h-6 text-gray-700" />
              </button>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-[#10B981] to-[#059669] rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm font-bold">ET</span>
                </div>
                <span className="font-semibold text-gray-900">Elna Tech</span>
              </div>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors">
                <Search className="w-5 h-5 text-gray-700" />
              </button>
            </div>
            <div className="p-6 text-center text-gray-400 text-sm">
              Contenu de la page
            </div>
          </div>
        </div>

        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <code className="text-xs text-gray-700">
            Hauteur header : 64px (h-16) • Back button : 40x40px minimum • Title : font-semibold
          </code>
        </div>
      </div>

      {/* Floating Action Button (FAB) */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Floating Action Button (FAB)</h2>
        <div className="bg-gray-100 rounded-2xl p-8">
          <div className="max-w-sm mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-8 border-gray-900 relative">
              {/* Phone Screen */}
              <div className="h-96 bg-gradient-to-b from-gray-50 to-gray-100 p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Mes produits</h3>
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-white rounded-lg p-3 border border-gray-200">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gray-200 rounded-lg" />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">Produit {i}</p>
                          <p className="text-xs text-gray-500">Stock disponible</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAB */}
              <button className="absolute bottom-20 right-6 w-14 h-14 bg-[#10B981] text-white rounded-full shadow-xl flex items-center justify-center hover:bg-[#059669] transition-all hover:scale-110">
                <Plus className="w-6 h-6" strokeWidth={2.5} />
              </button>
            </div>

            <div className="mt-4 space-y-2">
              <div className="p-3 bg-white rounded-lg border border-gray-200">
                <p className="text-sm text-gray-700">
                  <strong>Standard FAB :</strong> 56x56px, position: 16px du bas et droite
                </p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm text-green-800">
                  <strong>Usage :</strong> Vendeurs ajoutent rapidement un nouveau produit/prix
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Breadcrumb / Stepper */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Stepper (Parcours Commande)</h2>
        <div className="bg-white border border-gray-200 rounded-xl p-8">
          <div className="max-w-2xl mx-auto">
            {/* Horizontal Stepper */}
            <div className="flex items-center justify-between mb-8">
              {[
                { step: 1, label: 'Panier', status: 'complete' },
                { step: 2, label: 'Paiement', status: 'active' },
                { step: 3, label: 'Livraison', status: 'upcoming' },
                { step: 4, label: 'Confirmation', status: 'upcoming' },
              ].map((item, index) => (
                <div key={item.step} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm mb-2 ${
                      item.status === 'complete' 
                        ? 'bg-[#10B981] text-white' 
                        : item.status === 'active'
                        ? 'bg-[#10B981] text-white ring-4 ring-[#10B981]/20'
                        : 'bg-gray-200 text-gray-500'
                    }`}>
                      {item.status === 'complete' ? '✓' : item.step}
                    </div>
                    <span className={`text-xs text-center ${
                      item.status === 'active' ? 'text-[#10B981] font-semibold' : 'text-gray-600'
                    }`}>
                      {item.label}
                    </span>
                  </div>
                  {index < 3 && (
                    <div className={`h-0.5 flex-1 -mt-6 ${
                      item.status === 'complete' ? 'bg-[#10B981]' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>

            {/* Mobile Stepper (Compact) */}
            <div className="lg:hidden">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-sm text-gray-600">Étape 2 sur 4</span>
                <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-[#10B981] rounded-full" style={{ width: '50%' }} />
                </div>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Paiement</h3>
              <p className="text-sm text-gray-600">Choisissez votre mode de paiement</p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal / Bottom Sheet */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Bottom Sheet (Mobile Modal)</h2>
        <div className="bg-gray-100 rounded-2xl p-8">
          <div className="max-w-sm mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-8 border-gray-900 relative">
              {/* Dimmed Background */}
              <div className="h-96 bg-gray-900/50 flex items-end">
                {/* Bottom Sheet */}
                <div className="w-full bg-white rounded-t-3xl p-6 animate-slide-up">
                  <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Filtrer les produits</h3>
                  
                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Prix maximum</label>
                      <input 
                        type="range" 
                        className="w-full"
                        min="0" 
                        max="100000" 
                        step="5000"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Catégorie</label>
                      <select className="w-full h-11 px-4 border border-gray-300 rounded-lg">
                        <option>Toutes catégories</option>
                        <option>Céréales</option>
                        <option>Huiles</option>
                      </select>
                    </div>
                  </div>

                  <button className="w-full h-12 bg-[#10B981] text-white rounded-lg font-medium">
                    Appliquer les filtres
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-900">
                <strong>💡 Bottom Sheet :</strong> Meilleur que les modals plein écran sur mobile - plus facile à fermer
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
        <h3 className="font-semibold text-yellow-900 mb-2">📱 Principes de Navigation Mobile</h3>
        <ul className="text-sm text-yellow-800 space-y-2">
          <li>• <strong>Zone de confort du pouce</strong> : Actions principales en bas de l'écran (bottom tabs, FAB)</li>
          <li>• <strong>Maximum 5 items</strong> : Tab bar ne doit pas dépasser 5 options pour rester lisible</li>
          <li>• <strong>Back button toujours visible</strong> : Facilite la navigation pour utilisateurs peu tech-savvy</li>
          <li>• <strong>Bottom sheets &gt; Modals</strong> : Plus naturel sur mobile, geste de fermeture intuitif</li>
          <li>• <strong>Badges de notification</strong> : Visibles mais pas intrusifs (panier, messages)</li>
          <li>• <strong>Labels textuels requis</strong> : Ne pas se fier uniquement aux icônes (littératie variable)</li>
        </ul>
      </div>
    </div>
  );
}
