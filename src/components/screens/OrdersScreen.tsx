import { Package, Clock, CheckCircle, AlertCircle, MapPin, Phone, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';

type ActiveOrder = {
  id: string;
  status: 'in_delivery' | 'escrow';
  statusLabel: string;
  date: string;
  items: { name: string; qty: number; price: number }[];
  subtotal: number;
  delivery: number;
  total: number;
  merchant: string;
  zone: string;
  deliveryAddress: string;
  escrowStatus: 'held' | 'released' | 'pending';
  otpRequired: boolean;
};

type CompletedOrder = {
  id: string;
  status: 'delivered' | 'disputed';
  statusLabel: string;
  date: string;
  items: { name: string; qty: number; price: number }[];
  total: number;
  merchant: string;
  canReorder?: boolean;
  disputeReason?: string;
};

type Order = ActiveOrder | CompletedOrder;

function isActiveOrder(order: Order): order is ActiveOrder {
  return order.status === 'in_delivery' || order.status === 'escrow';
}

const DEFAULT_ACTIVE_ORDERS: ActiveOrder[] = [
  {
    id: 'TG-2451',
    status: 'in_delivery',
    statusLabel: 'En livraison',
    date: '24 jan 2026',
    items: [
      { name: 'Riz parfumé 50kg', qty: 3, price: 29500 },
      { name: 'Huile végétale 20L', qty: 2, price: 48000 },
    ],
    subtotal: 185250,
    delivery: 2000,
    total: 187250,
    merchant: 'Mamadou Store',
    zone: 'Tokoin',
    deliveryAddress: 'Marché Adidogomé, Stand B12',
    escrowStatus: 'held',
    otpRequired: true,
  },
  {
    id: 'TG-2450',
    status: 'escrow',
    statusLabel: 'Paiement sécurisé',
    date: '23 jan 2026',
    items: [
      { name: 'Sucre blanc 50kg', qty: 5, price: 42000 },
    ],
    subtotal: 210000,
    delivery: 1500,
    total: 211500,
    merchant: 'Koffi Distrib',
    zone: 'Agoè',
    deliveryAddress: 'Boutique Centre-ville',
    escrowStatus: 'held',
    otpRequired: false,
  },
];

const DEFAULT_COMPLETED_ORDERS: CompletedOrder[] = [
  {
    id: 'TG-2390',
    status: 'delivered',
    statusLabel: 'Livrée',
    date: '20 jan 2026',
    items: [
      { name: 'Farine de blé 50kg', qty: 4, price: 38500 },
    ],
    total: 154000,
    merchant: 'Grace Trading',
    canReorder: true,
  },
  {
    id: 'TG-2301',
    status: 'disputed',
    statusLabel: 'Litige en cours',
    date: '18 jan 2026',
    items: [
      { name: 'Huile végétale 20L', qty: 3, price: 48000 },
    ],
    total: 144000,
    merchant: 'ABC Commerce',
    disputeReason: 'Produit endommagé à la livraison',
  },
];

export function OrdersScreen({ onNavigate }: { onNavigate?: (route: any, params?: any) => void }) {
  const [activeTab, setActiveTab] = useState('active');
  const isOnline = useOnlineStatus();
  const [activeOrders, setActiveOrders] = useState<ActiveOrder[]>(DEFAULT_ACTIVE_ORDERS);
  const [completedOrders, setCompletedOrders] = useState<CompletedOrder[]>(DEFAULT_COMPLETED_ORDERS);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  // Chargement des données depuis le cache au démarrage
  useEffect(() => {
    const loadCachedData = () => {
      try {
        const cachedActive = localStorage.getItem('orders_active');
        const cachedCompleted = localStorage.getItem('orders_completed');
        const cachedUpdate = localStorage.getItem('orders_last_updated');

        if (cachedActive) setActiveOrders(JSON.parse(cachedActive));
        if (cachedCompleted) setCompletedOrders(JSON.parse(cachedCompleted));
        if (cachedUpdate) setLastUpdated(cachedUpdate);
      } catch (error) {
        console.error('Erreur lors du chargement du cache commandes:', error);
      }
    };

    loadCachedData();
  }, []);

  // Simulation de mise à jour des données quand on est en ligne
  useEffect(() => {
    if (isOnline) {
      // Simuler une requête API
      const timer = setTimeout(() => {
        // Mise à jour du cache avec les données "fraîches"
        localStorage.setItem('orders_active', JSON.stringify(DEFAULT_ACTIVE_ORDERS));
        localStorage.setItem('orders_completed', JSON.stringify(DEFAULT_COMPLETED_ORDERS));
        
        const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setLastUpdated(now);
        localStorage.setItem('orders_last_updated', now);
      }, 2000);
      
      return () => clearTimeout(timer);
    }
  }, [isOnline]);

  const orders: Order[] = activeTab === 'active' ? activeOrders : completedOrders;

  return (
    <div className="bg-gray-50 min-h-full">
      {/* Header */}
      <div className="bg-white px-6 pt-4 pb-4 border-b border-gray-200">
        <h1 className="text-xl font-semibold text-gray-900 mb-4">Mes Commandes</h1>

        {/* Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('active')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${activeTab === 'active'
              ? 'bg-[#10B981] text-white'
              : 'bg-gray-100 text-gray-700'
              }`}
          >
            En cours ({activeOrders.length})
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${activeTab === 'completed'
              ? 'bg-[#10B981] text-white'
              : 'bg-gray-100 text-gray-700'
              }`}
          >
            Terminées ({completedOrders.length})
          </button>
        </div>
      </div>

      {/* Orders List */}
      <div className="px-6 py-4 space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
            {/* Order Header */}
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">#{order.id}</h3>
                  <p className="text-xs text-gray-600">{order.date}</p>
                </div>
                <span className={`flex items-center gap-1 text-xs px-3 py-1.5 rounded-full font-medium ${order.status === 'in_delivery' ? 'bg-blue-100 text-blue-700' :
                  order.status === 'escrow' ? 'bg-purple-100 text-purple-700' :
                    order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                      'bg-red-100 text-red-700'
                  }`}>
                  {order.status === 'in_delivery' && <Clock className="w-3 h-3" />}
                  {order.status === 'escrow' && <Package className="w-3 h-3" />}
                  {order.status === 'delivered' && <CheckCircle className="w-3 h-3" />}
                  {order.status === 'disputed' && <AlertCircle className="w-3 h-3" />}
                  {order.statusLabel}
                </span>
              </div>

              {/* Escrow Badge */}
              {isActiveOrder(order) && order.escrowStatus === 'held' && (
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs">🔒</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-purple-900">Paiement sécurisé</p>
                      <p className="text-xs text-purple-700">
                        {order.total.toLocaleString()} FCFA en séquestre - Libéré à la livraison
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Items */}
              <div className="space-y-2 mb-3">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                        <Package className="w-4 h-4 text-gray-400" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{item.name}</p>
                        <p className="text-xs text-gray-600">{item.qty} x {item.price.toLocaleString()} F</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Merchant Info */}
              <div className="flex items-center gap-2 text-xs text-gray-600 mb-3">
                <MapPin className="w-3 h-3" />
                <span>{order.merchant} • {'zone' in order ? order.zone : 'Zone non spécifiée'}</span>
              </div>

              {/* Total */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <span className="text-sm text-gray-600">Total</span>
                <span className="text-lg font-bold text-[#10B981]">{order.total.toLocaleString()} FCFA</span>
              </div>
            </div>

            {/* Actions */}
            <div className="p-4 bg-gray-50">
              {isActiveOrder(order) && order.status === 'in_delivery' && order.otpRequired && (
                <div className="mb-3">
                  <button className="w-full h-11 bg-[#10B981] text-white rounded-xl font-semibold hover:bg-[#059669] transition-colors">
                    Entrer le code de livraison
                  </button>
                </div>
              )}

              {order.status === 'escrow' && (
                <div className="mb-3">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-2">
                    <p className="text-xs text-blue-900">
                      ⏳ En attente de validation vendeur. Préparation de votre commande en cours.
                    </p>
                  </div>
                </div>
              )}

              {order.status === 'disputed' && 'disputeReason' in order && (
                <div className="mb-3">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-2">
                    <p className="text-xs font-semibold text-red-900 mb-1">Raison du litige:</p>
                    <p className="text-xs text-red-800">{order.disputeReason}</p>
                    <p className="text-xs text-red-600 mt-2">
                      Un agent vérifie votre réclamation (délai : 24-48h)
                    </p>
                  </div>
                  <button className="w-full h-10 border-2 border-red-500 text-red-600 rounded-lg text-sm font-semibold hover:bg-red-50 transition-colors">
                    Détails du litige
                  </button>
                </div>
              )}

              {'canReorder' in order && order.canReorder && (
                <button className="w-full h-10 border-2 border-[#10B981] text-[#10B981] rounded-lg text-sm font-semibold hover:bg-[#10B981]/10 transition-colors mb-2">
                  Commander à nouveau
                </button>
              )}

              <div className="flex gap-2">
                <button className="flex-1 h-10 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-1">
                  <Phone className="w-4 h-4" />
                  Contacter
                </button>
                <button
                  onClick={() => onNavigate && onNavigate('order-detail', { orderId: order.id })}
                  className="flex-1 h-10 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-1"
                >
                  Détails
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {orders.length === 0 && (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-10 h-10 text-gray-400" />
            </div>
            <p className="text-gray-600 mb-1">Aucune commande</p>
            <p className="text-sm text-gray-500">Vos commandes apparaîtront ici</p>
          </div>
        )}

        {/* Escrow Info Card */}
        {activeTab === 'active' && orders.length > 0 && (
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 mt-6">
            <h3 className="text-white font-semibold mb-2">🔒 Système de séquestre</h3>
            <p className="text-white/90 text-sm mb-4">
              Votre argent est sécurisé jusqu'à la livraison. Le vendeur ne reçoit le paiement qu'après validation avec votre code OTP.
            </p>
            <div className="flex items-center gap-2 text-white/90 text-xs">
              <CheckCircle className="w-4 h-4" />
              <span>100% sécurisé • 0% de fraude</span>
            </div>
          </div>
        )}

        {/* Bottom Spacing */}
        <div className="h-6" />
      </div>
    </div>
  );
}
