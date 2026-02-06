import {
  User, ChevronRight, Wallet, TrendingUp, Star, Settings,
  HelpCircle, Shield, LogOut, CreditCard, Bell, MapPin, Package
} from 'lucide-react';

export function ProfileScreen({ onNavigate }: { onNavigate: (route: any) => void }) {
  const userStats = {
    name: 'Mamadou Koné',
    role: 'Acheteur Premium',
    phone: '+228 90 12 34 56',
    memberSince: 'Jan 2025',
    creditScore: 92,
    creditGrade: 'A+',
    totalOrders: 47,
    successRate: 98,
    walletBalance: 2450000,
    rating: 4.9,
    reviews: 23,
  };

  const menuSections = [
    {
      title: 'Compte',
      items: [
        { icon: Wallet, label: 'Mon Wallet', value: `${userStats.walletBalance.toLocaleString()} FCFA`, color: 'text-green-600', action: () => onNavigate('wallet') },
        { icon: TrendingUp, label: 'Score Crédit', value: userStats.creditGrade, badge: userStats.creditScore, color: 'text-blue-600' },
        { icon: Star, label: 'Évaluations', value: `${userStats.rating}/5`, badge: `${userStats.reviews} avis`, color: 'text-yellow-600' },
        { icon: CreditCard, label: 'Moyens de paiement', color: 'text-purple-600', action: () => onNavigate('wallet') },
      ],
    },
    {
      title: 'Préférences',
      items: [
        { icon: Bell, label: 'Notifications', color: 'text-orange-600' },
        { icon: MapPin, label: 'Adresses de livraison', color: 'text-indigo-600' },
        { icon: Settings, label: 'Paramètres', color: 'text-gray-600' },
      ],
    },
    {
      title: 'Espace Vendeur',
      items: [
        { icon: TrendingUp, label: 'Tableau de bord', color: 'text-purple-600', action: () => onNavigate('analytics') },
        { icon: Package, label: 'Ajouter un produit', color: 'text-orange-600', action: () => onNavigate('add-product') },
      ],
    },
    {
      title: 'Support',
      items: [
        { icon: HelpCircle, label: 'Centre d\'aide', color: 'text-blue-600' },
        { icon: Shield, label: 'Sécurité & Confidentialité', color: 'text-red-600' },
      ],
    },
  ];

  return (
    <div className="bg-gray-50 min-h-full">
      {/* Header Profile */}
      <div className="bg-gradient-to-br from-[#10B981] to-[#059669] px-6 pt-4 pb-8 rounded-b-3xl">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center relative">
            <span className="text-3xl font-bold text-[#10B981]">
              {userStats.name.split(' ').map(n => n[0]).join('')}
            </span>
            <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white">
              <span className="text-white text-sm">✓</span>
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-white text-xl font-semibold mb-1">{userStats.name}</h2>
            <p className="text-white/80 text-sm mb-1">{userStats.role}</p>
            <p className="text-white/70 text-xs">Membre depuis {userStats.memberSince}</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <p className="text-white text-2xl font-bold">{userStats.totalOrders}</p>
            <p className="text-white/80 text-xs">Commandes</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <p className="text-white text-2xl font-bold">{userStats.successRate}%</p>
            <p className="text-white/80 text-xs">Succès</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <p className="text-white text-2xl font-bold">{userStats.rating}</p>
            <p className="text-white/80 text-xs">Note</p>
          </div>
        </div>
      </div>

      {/* Credit Score Card */}
      <div className="px-6 -mt-4 mb-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-white/90 text-sm mb-1">Votre Score Crédit</p>
              <div className="flex items-baseline gap-2">
                <span className="text-white text-5xl font-bold">{userStats.creditScore}</span>
                <span className="text-white/80 text-xl">/100</span>
              </div>
            </div>
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
              <span className="text-white text-2xl font-bold">{userStats.creditGrade}</span>
            </div>
          </div>

          <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden mb-4">
            <div
              className="h-full bg-white rounded-full transition-all"
              style={{ width: `${userStats.creditScore}%` }}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <p className="text-white/80 text-xs mb-1">Limite crédit</p>
              <p className="text-white font-semibold">500,000 F</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <p className="text-white/80 text-xs mb-1">Délai paiement</p>
              <p className="text-white font-semibold">30 jours</p>
            </div>
          </div>

          <button className="w-full mt-4 h-11 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
            Améliorer mon score
          </button>
        </div>
      </div>

      {/* Menu Sections */}
      <div className="px-6 space-y-6">
        {menuSections.map((section, sectionIdx) => (
          <div key={sectionIdx}>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3 px-2">
              {section.title}
            </h3>
            <div className="bg-white rounded-2xl shadow-sm divide-y divide-gray-100">
              {section.items.map((item, itemIdx) => {
                const Icon = item.icon;
                return (
                  <button
                    key={itemIdx}
                    className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors"
                    onClick={(item as any).action}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.color === 'text-green-600' ? 'bg-green-100' :
                      item.color === 'text-blue-600' ? 'bg-blue-100' :
                        item.color === 'text-yellow-600' ? 'bg-yellow-100' :
                          item.color === 'text-purple-600' ? 'bg-purple-100' :
                            item.color === 'text-orange-600' ? 'bg-orange-100' :
                              item.color === 'text-indigo-600' ? 'bg-indigo-100' :
                                item.color === 'text-red-600' ? 'bg-red-100' :
                                  'bg-gray-100'
                      }`}>
                      <Icon className={`w-5 h-5 ${item.color}`} />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="font-medium text-gray-900 text-sm">{item.label}</p>
                      {item.value && (
                        <p className="text-xs text-gray-600">{item.value}</p>
                      )}
                    </div>
                    {item.badge && (
                      <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full font-medium">
                        {item.badge}
                      </span>
                    )}
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* Payment Methods */}
        <div>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3 px-2">
            Paiement Mobile
          </h3>
          <div className="space-y-3">
            <div className="bg-gradient-to-r from-[#00A859] to-[#008A48] rounded-2xl p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <span className="text-[#00A859] font-bold text-xl">F</span>
              </div>
              <div className="flex-1">
                <p className="text-white font-semibold">Flooz (Moov)</p>
                <p className="text-white/80 text-xs">{userStats.phone}</p>
              </div>
              <span className="text-white text-xs bg-white/20 px-2 py-1 rounded-full">Principal</span>
            </div>

            <div className="bg-gradient-to-r from-[#FF6B00] to-[#E66000] rounded-2xl p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <span className="text-[#FF6B00] font-bold text-xl">T</span>
              </div>
              <div className="flex-1">
                <p className="text-white font-semibold">T-Money (Togocom)</p>
                <p className="text-white/80 text-xs">Non configuré</p>
              </div>
              <button className="text-white text-xs underline">Ajouter</button>
            </div>
          </div>
        </div>

        {/* Logout */}
        <div className="pb-6">
          <button
            onClick={() => {
              // For demo purposes: Clear onboarding + refresh
              localStorage.removeItem('onboarding_complete');
              window.location.reload();
            }}
            className="w-full flex items-center justify-center gap-2 h-12 border-2 border-red-500 text-red-600 rounded-xl font-semibold hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Se déconnecter
          </button>
        </div>

        {/* App Version */}
        <div className="text-center pb-6 text-xs text-gray-500">
          <p>Elna Tech v1.0.0</p>
          <p className="mt-1">🇹🇬 Made in Togo with ❤️</p>
        </div>
      </div>
    </div>
  );
}
