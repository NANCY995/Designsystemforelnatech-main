import { ArrowLeft, Bell, TrendingDown, Package, CreditCard, Star, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { useState } from 'react';

export function NotificationsScreen({ onBack, onNavigate }: { onBack: () => void; onNavigate: (route: any, params?: any) => void }) {
  const [activeTab, setActiveTab] = useState<'all' | 'unread'>('all');

  const notifications = [
    {
      id: 1,
      type: 'price_alert',
      icon: TrendingDown,
      color: 'green',
      title: 'Prix en baisse !',
      message: 'Riz parfumé 50kg : 29,500 F (-15%)',
      merchant: 'Mamadou Store',
      time: '5 min',
      unread: true,
      action: 'Voir l\'offre',
    },
    {
      id: 2,
      type: 'order',
      icon: Package,
      color: 'blue',
      title: 'Commande en livraison',
      message: 'Votre commande #TG-2451 arrive dans 30 minutes',
      time: '15 min',
      unread: true,
      action: 'Suivre',
    },
    {
      id: 3,
      type: 'credit',
      icon: CreditCard,
      color: 'purple',
      title: 'Nouveau crédit disponible',
      message: 'Votre limite a augmenté à 500,000 F (+100K)',
      time: '1 heure',
      unread: true,
      action: 'Voir détails',
    },
    {
      id: 4,
      type: 'order_complete',
      icon: CheckCircle,
      color: 'green',
      title: 'Livraison confirmée',
      message: 'Paiement de 187,250 F libéré au vendeur',
      merchant: 'Mamadou Store',
      time: '2 heures',
      unread: false,
    },
    {
      id: 5,
      type: 'review',
      icon: Star,
      color: 'yellow',
      title: 'Nouvelle évaluation',
      message: 'Mamadou Store vous a donné 5 étoiles',
      time: '3 heures',
      unread: false,
    },
    {
      id: 6,
      type: 'payment_reminder',
      icon: Clock,
      color: 'orange',
      title: 'Rappel de paiement',
      message: 'Avance de 150,000 F à rembourser dans 3 jours',
      time: '5 heures',
      unread: false,
      action: 'Rembourser',
    },
    {
      id: 7,
      type: 'order_issue',
      icon: AlertCircle,
      color: 'red',
      title: 'Litige ouvert',
      message: 'Un agent examine votre réclamation #TG-2301',
      time: '1 jour',
      unread: false,
      action: 'Voir litige',
    },
    {
      id: 8,
      type: 'new_product',
      icon: Package,
      color: 'blue',
      title: 'Nouveau produit disponible',
      message: 'Fatou SARL : Huile de palme 25L à 52,000 F',
      merchant: 'Fatou SARL',
      time: '2 jours',
      unread: false,
      action: 'Voir produit',
    },
  ];

  const filteredNotifications = activeTab === 'unread'
    ? notifications.filter(n => n.unread)
    : notifications;

  const unreadCount = notifications.filter(n => n.unread).length;

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string }> = {
      green: { bg: 'bg-green-100', text: 'text-green-600' },
      blue: { bg: 'bg-blue-100', text: 'text-blue-600' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-600' },
      yellow: { bg: 'bg-yellow-100', text: 'text-yellow-600' },
      orange: { bg: 'bg-orange-100', text: 'text-orange-600' },
      red: { bg: 'bg-red-100', text: 'text-red-600' },
    };
    return colors[color] || colors.blue;
  };

  const markAllAsRead = () => {
    // Logic to mark all as read
    alert('Toutes les notifications marquées comme lues');
  };

  return (
    <div className="bg-gray-50 min-h-full">
      {/* Header */}
      <div className="bg-white px-6 pt-4 pb-4 border-b border-gray-200 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100"
            >
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <div>
              <h1 className="font-semibold text-gray-900">Notifications</h1>
              {unreadCount > 0 && (
                <p className="text-xs text-gray-600">{unreadCount} non lue{unreadCount > 1 ? 's' : ''}</p>
              )}
            </div>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="text-sm text-[#10B981] font-medium"
            >
              Tout lire
            </button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('all')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${activeTab === 'all'
              ? 'bg-[#10B981] text-white'
              : 'bg-gray-100 text-gray-700'
              }`}
          >
            Toutes ({notifications.length})
          </button>
          <button
            onClick={() => setActiveTab('unread')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors relative ${activeTab === 'unread'
              ? 'bg-[#10B981] text-white'
              : 'bg-gray-100 text-gray-700'
              }`}
          >
            Non lues ({unreadCount})
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="px-6 py-4">
        {filteredNotifications.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell className="w-10 h-10 text-gray-400" />
            </div>
            <p className="text-gray-600 mb-1">Aucune notification</p>
            <p className="text-sm text-gray-500">Vous êtes à jour !</p>
          </div>
        ) : (
          <div className="space-y-3 pb-6">
            {filteredNotifications.map((notification) => {
              const Icon = notification.icon;
              const colors = getColorClasses(notification.color);

              return (
                <div
                  key={notification.id}
                  className={`bg-white rounded-xl p-4 shadow-sm ${notification.unread ? 'border-2 border-[#10B981]' : 'border border-gray-200'
                    }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 ${colors.bg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <Icon className={`w-5 h-5 ${colors.text}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <h3 className="font-semibold text-gray-900 text-sm">
                          {notification.title}
                        </h3>
                        {notification.unread && (
                          <span className="w-2 h-2 bg-[#10B981] rounded-full flex-shrink-0 mt-1.5" />
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-1">
                        {notification.message}
                      </p>
                      {notification.merchant && (
                        <p className="text-xs text-gray-500 mb-2">
                          Par {notification.merchant}
                        </p>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">{notification.time}</span>
                        {notification.action && (
                          <button
                            onClick={() => {
                              switch (notification.type) {
                                case 'price_alert': onNavigate('prices'); break;
                                case 'order': onNavigate('order-detail', { orderId: 'TG-2451' }); break;
                                case 'credit': onNavigate('credit'); break;
                                case 'payment_reminder': onNavigate('cash-advance'); break;
                                case 'order_issue': onNavigate('dispute', { orderId: 'TG-2301' }); break;
                                case 'new_product': onNavigate('product-detail', { id: 1 }); break;
                                default: break;
                              }
                            }}
                            className="text-xs text-[#10B981] font-semibold hover:underline"
                          >
                            {notification.action}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      {filteredNotifications.length > 0 && (
        <div className="fixed bottom-6 left-6 right-6 max-w-md mx-auto">
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#10B981]/10 rounded-lg flex items-center justify-center">
                <Bell className="w-5 h-5 text-[#10B981]" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900">Notifications activées</p>
                <p className="text-xs text-gray-600">Vous recevrez toutes les alertes importantes</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
