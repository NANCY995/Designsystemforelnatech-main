import { ArrowLeft, Search, Star, MapPin, Phone, MessageCircle, ChevronRight, UserPlus, TrendingUp } from 'lucide-react';
import { useState } from 'react';

export function ContactsScreen({ onBack }: { onBack: () => void }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'suppliers' | 'clients'>('all');

  const contacts = [
    {
      id: 1,
      name: 'Mamadou Store',
      type: 'supplier',
      category: 'Alimentation',
      zone: 'Tokoin',
      phone: '+228 90 12 34 56',
      rating: 4.8,
      orders: 24,
      totalSpent: 4250000,
      lastOrder: '2 jours',
      verified: true,
      notes: 'Bon rapport qualité-prix. Livraison rapide.',
      avatar: 'MA',
    },
    {
      id: 2,
      name: 'Fatou SARL',
      type: 'supplier',
      category: 'Huiles & Graisses',
      zone: 'Adidogomé',
      phone: '+228 91 23 45 67',
      rating: 4.6,
      orders: 12,
      totalSpent: 1890000,
      lastOrder: '5 jours',
      verified: true,
      notes: 'Produits de qualité premium',
      avatar: 'FS',
    },
    {
      id: 3,
      name: 'Boutique Kofi',
      type: 'client',
      category: 'Détaillant',
      zone: 'Agoè',
      phone: '+228 70 34 56 78',
      rating: 4.9,
      orders: 8,
      totalRevenue: 650000,
      lastOrder: '1 jour',
      verified: false,
      notes: 'Client fidèle, paiement toujours à temps',
      avatar: 'BK',
    },
    {
      id: 4,
      name: 'Grace Trading',
      type: 'supplier',
      category: 'Construction',
      zone: 'Nyékonakpoé',
      phone: '+228 90 45 67 89',
      rating: 4.7,
      orders: 6,
      totalSpent: 980000,
      lastOrder: '1 semaine',
      verified: true,
      notes: 'Bon pour ciment et fer',
      avatar: 'GT',
    },
    {
      id: 5,
      name: 'Mini Market Afia',
      type: 'client',
      category: 'Détaillant',
      zone: 'Tokoin',
      phone: '+228 91 56 78 90',
      rating: 4.5,
      orders: 15,
      totalRevenue: 1250000,
      lastOrder: '3 jours',
      verified: false,
      notes: 'Commandes régulières chaque semaine',
      avatar: 'MM',
    },
  ];

  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'all' || contact.type === activeTab.replace('s', '');
    return matchesSearch && matchesTab;
  });

  const stats = {
    totalSuppliers: contacts.filter(c => c.type === 'supplier').length,
    totalClients: contacts.filter(c => c.type === 'client').length,
    totalSpent: contacts.filter(c => c.type === 'supplier').reduce((sum, c) => sum + (c.totalSpent || 0), 0),
    totalRevenue: contacts.filter(c => c.type === 'client').reduce((sum, c) => sum + (c.totalRevenue || 0), 0),
  };

  return (
    <div className="bg-gray-50 min-h-full">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#10B981] to-[#059669] px-6 pt-4 pb-6 rounded-b-3xl text-white">
        <div className="flex items-center gap-3 mb-2">
          <button
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/20 hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-semibold">Carnet d'adresses</h1>
        </div>
        <p className="text-white/80 text-sm">Vos contacts professionnels B2B</p>
      </div>

      <div className="px-6 -mt-3">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-lg">🏪</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.totalSuppliers}</p>
                <p className="text-xs text-gray-600">Fournisseurs</p>
              </div>
            </div>
            <p className="text-xs text-gray-600">
              Dépensé: <span className="font-semibold text-gray-900">{(stats.totalSpent / 1000000).toFixed(1)}M F</span>
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-lg">👥</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.totalClients}</p>
                <p className="text-xs text-gray-600">Clients</p>
              </div>
            </div>
            <p className="text-xs text-gray-600">
              Revenus: <span className="font-semibold text-gray-900">{(stats.totalRevenue / 1000000).toFixed(1)}M F</span>
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Chercher un contact..."
              className="w-full h-12 pl-12 pr-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent bg-white"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setActiveTab('all')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${activeTab === 'all'
              ? 'bg-[#10B981] text-white'
              : 'bg-white text-gray-700 border border-gray-200'
              }`}
          >
            Tous ({contacts.length})
          </button>
          <button
            onClick={() => setActiveTab('suppliers')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${activeTab === 'suppliers'
              ? 'bg-[#10B981] text-white'
              : 'bg-white text-gray-700 border border-gray-200'
              }`}
          >
            Fournisseurs ({stats.totalSuppliers})
          </button>
          <button
            onClick={() => setActiveTab('clients')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${activeTab === 'clients'
              ? 'bg-[#10B981] text-white'
              : 'bg-white text-gray-700 border border-gray-200'
              }`}
          >
            Clients ({stats.totalClients})
          </button>
        </div>

        {/* Contacts List */}
        <div className="space-y-3 pb-6">
          {filteredContacts.map((contact) => (
            <div key={contact.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="p-4">
                <div className="flex items-start gap-3 mb-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold relative ${contact.type === 'supplier'
                    ? 'bg-gradient-to-br from-blue-500 to-blue-600'
                    : 'bg-gradient-to-br from-[#10B981] to-[#059669]'
                    }`}>
                    {contact.avatar}
                    {contact.verified && (
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white">
                        <span className="text-white text-xs">✓</span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900 text-sm">{contact.name}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${contact.type === 'supplier'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-green-100 text-green-700'
                        }`}>
                        {contact.type === 'supplier' ? 'Fournisseur' : 'Client'}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mb-1">{contact.category}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-600">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        <span>{contact.zone}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold text-gray-900">{contact.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 mb-3">
                  <div className="bg-gray-50 rounded-lg p-2 text-center">
                    <p className="text-xs text-gray-600">Commandes</p>
                    <p className="text-sm font-bold text-gray-900">{contact.orders}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2 text-center">
                    <p className="text-xs text-gray-600">{contact.type === 'supplier' ? 'Dépensé' : 'Revenus'}</p>
                    <p className="text-sm font-bold text-[#10B981]">
                      {((contact.totalSpent || contact.totalRevenue || 0) / 1000).toFixed(0)}K
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2 text-center">
                    <p className="text-xs text-gray-600">Dernier</p>
                    <p className="text-sm font-bold text-gray-900">{contact.lastOrder}</p>
                  </div>
                </div>

                {/* Notes */}
                {contact.notes && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-2 mb-3">
                    <p className="text-xs text-blue-900">
                      📝 {contact.notes}
                    </p>
                  </div>
                )}

                {/* Actions */}
                <div className="grid grid-cols-3 gap-2">
                  <button className="flex items-center justify-center gap-1 h-9 border border-gray-300 text-gray-700 rounded-lg text-xs font-medium hover:bg-gray-50">
                    <Phone className="w-3 h-3" />
                    Appeler
                  </button>
                  <button className="flex items-center justify-center gap-1 h-9 border border-gray-300 text-gray-700 rounded-lg text-xs font-medium hover:bg-gray-50">
                    <MessageCircle className="w-3 h-3" />
                    Message
                  </button>
                  <button className="flex items-center justify-center gap-1 h-9 border border-gray-300 text-gray-700 rounded-lg text-xs font-medium hover:bg-gray-50">
                    <ChevronRight className="w-3 h-3" />
                    Détails
                  </button>
                </div>
              </div>
            </div>
          ))}

          {filteredContacts.length === 0 && (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <UserPlus className="w-10 h-10 text-gray-400" />
              </div>
              <p className="text-gray-600 mb-1">Aucun contact trouvé</p>
              <p className="text-sm text-gray-500">Essayez une autre recherche</p>
            </div>
          )}
        </div>

        {/* Add Contact FAB */}
        <button className="fixed bottom-24 right-8 w-14 h-14 bg-[#10B981] text-white rounded-full shadow-xl flex items-center justify-center hover:bg-[#059669] transition-all hover:scale-110">
          <UserPlus className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
