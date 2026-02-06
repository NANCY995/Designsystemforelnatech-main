import { ArrowLeft, Package, MapPin, Phone, MessageCircle, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { useState } from 'react';

export function OrderDetailScreen({ orderId, onBack }: { orderId: string; onBack: () => void }) {
  const [otpCode, setOtpCode] = useState(['', '', '', '', '', '']);
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [validating, setValidating] = useState(false);

  const order = {
    id: 'TG-2451',
    status: 'in_delivery',
    statusLabel: 'En livraison',
    date: '24 janvier 2026',
    time: '14:30',
    items: [
      { 
        name: 'Riz parfumé 50kg', 
        qty: 3, 
        price: 29500, 
        image: '🌾',
        category: 'Alimentation'
      },
      { 
        name: 'Huile végétale 20L', 
        qty: 2, 
        price: 48000,
        image: '🫒',
        category: 'Alimentation'
      },
    ],
    subtotal: 185250,
    delivery: 2000,
    escrowFee: 1850,
    total: 189100,
    merchant: {
      name: 'Mamadou Store',
      phone: '+228 90 12 34 56',
      zone: 'Tokoin',
      rating: 4.8,
      verified: true,
    },
    deliveryAddress: 'Marché Adidogomé, Stand B12',
    deliveryEstimate: '16:00 - 17:00',
    escrowAmount: 189100,
    escrowStatus: 'held',
    deliveryCode: '8 4 2 9 5 1',
    timeline: [
      { status: 'Commandé', time: '14:30', completed: true },
      { status: 'Payé (Escrow)', time: '14:32', completed: true },
      { status: 'Préparation', time: '14:45', completed: true },
      { status: 'En livraison', time: '15:30', completed: true, current: true },
      { status: 'Livré', time: 'En attente OTP', completed: false },
    ],
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...otpCode];
      newOtp[index] = value;
      setOtpCode(newOtp);
      
      if (value && index < 5) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        nextInput?.focus();
      }
    }
  };

  const handleValidateDelivery = () => {
    setValidating(true);
    setTimeout(() => {
      // Simulation validation
      alert('✅ Livraison confirmée ! Le paiement de ' + order.escrowAmount.toLocaleString() + ' FCFA a été libéré au vendeur.');
      setValidating(false);
      onBack();
    }, 2000);
  };

  return (
    <div className="bg-gray-50 min-h-full">
      {/* Header */}
      <div className="bg-white px-6 pt-4 pb-4 border-b border-gray-200 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-3">
          <button 
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <div className="flex-1">
            <h1 className="font-semibold text-gray-900">Commande #{order.id}</h1>
            <p className="text-xs text-gray-600">{order.date} • {order.time}</p>
          </div>
          <span className="flex items-center gap-1 text-xs px-3 py-1.5 bg-blue-100 text-blue-700 rounded-full font-medium">
            <Clock className="w-3 h-3" />
            {order.statusLabel}
          </span>
        </div>
      </div>

      <div className="px-6 py-4">
        {/* Escrow Alert */}
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-white text-lg">🔒</span>
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-purple-900 mb-1">
                Paiement sécurisé
              </h3>
              <p className="text-xs text-purple-800 mb-2">
                {order.escrowAmount.toLocaleString()} FCFA en séquestre
              </p>
              <div className="bg-purple-100 rounded-lg p-2">
                <p className="text-xs text-purple-900">
                  💡 Votre argent sera libéré au vendeur uniquement après validation de livraison avec votre code OTP.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Delivery Timeline */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Suivi de commande</h3>
          <div className="space-y-4">
            {order.timeline.map((step, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="relative">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    step.completed 
                      ? 'bg-[#10B981] text-white' 
                      : 'bg-gray-200 text-gray-500'
                  } ${step.current ? 'ring-4 ring-[#10B981]/20' : ''}`}>
                    {step.completed ? <CheckCircle className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                  </div>
                  {index < order.timeline.length - 1 && (
                    <div className={`absolute left-1/2 top-8 w-0.5 h-8 -translate-x-1/2 ${
                      step.completed ? 'bg-[#10B981]' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
                <div className="flex-1 pt-1">
                  <p className={`text-sm font-medium ${
                    step.completed ? 'text-gray-900' : 'text-gray-500'
                  }`}>
                    {step.status}
                  </p>
                  <p className="text-xs text-gray-600">{step.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Info */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <h3 className="font-semibold text-gray-900 mb-3">Informations de livraison</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-gray-900">{order.deliveryAddress}</p>
                <p className="text-xs text-gray-600 mt-1">Arrivée estimée: {order.deliveryEstimate}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Items */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <h3 className="font-semibold text-gray-900 mb-3">Articles commandés</h3>
          <div className="space-y-3">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div className="w-14 h-14 bg-gradient-to-br from-amber-100 to-orange-200 rounded-lg flex items-center justify-center text-2xl">
                  {item.image}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{item.name}</p>
                  <p className="text-xs text-gray-600">{item.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">{item.qty}x</p>
                  <p className="text-xs text-gray-600">{item.price.toLocaleString()} F</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Sous-total</span>
              <span className="text-gray-900">{order.subtotal.toLocaleString()} F</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Livraison</span>
              <span className="text-gray-900">{order.delivery.toLocaleString()} F</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Frais séquestre (1%)</span>
              <span className="text-gray-900">{order.escrowFee.toLocaleString()} F</span>
            </div>
            <div className="flex justify-between font-semibold pt-2 border-t border-gray-200">
              <span className="text-gray-900">Total</span>
              <span className="text-[#10B981]">{order.total.toLocaleString()} FCFA</span>
            </div>
          </div>
        </div>

        {/* Merchant Info */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <h3 className="font-semibold text-gray-900 mb-3">Vendeur</h3>
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#10B981] to-[#059669] rounded-lg flex items-center justify-center text-white font-bold relative">
              {order.merchant.name.substring(0, 2).toUpperCase()}
              {order.merchant.verified && (
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white">
                  <CheckCircle className="w-3 h-3 text-white" />
                </div>
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-semibold text-gray-900">{order.merchant.name}</h4>
                {order.merchant.verified && (
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                    Vérifié
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-600 mb-2">{order.merchant.zone}</p>
              <div className="flex items-center gap-1 text-xs text-gray-600">
                <span className="text-yellow-500">★</span>
                <span className="font-semibold text-gray-900">{order.merchant.rating}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-4">
            <button className="flex items-center justify-center gap-2 h-10 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50">
              <Phone className="w-4 h-4" />
              Appeler
            </button>
            <button className="flex items-center justify-center gap-2 h-10 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50">
              <MessageCircle className="w-4 h-4" />
              Message
            </button>
          </div>
        </div>

        {/* OTP Validation */}
        {!showOtpInput ? (
          <button 
            onClick={() => setShowOtpInput(true)}
            className="w-full h-12 bg-[#10B981] text-white rounded-xl font-semibold hover:bg-[#059669] transition-colors shadow-lg"
          >
            Valider la livraison avec code OTP
          </button>
        ) : (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-[#10B981]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="w-8 h-8 text-[#10B981]" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Code de livraison</h3>
              <p className="text-sm text-gray-600">
                Demandez le code à 6 chiffres au livreur
              </p>
            </div>

            <div className="flex gap-2 justify-between mb-6">
              {otpCode.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  inputMode="numeric"
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Backspace' && !digit && index > 0) {
                      const prevInput = document.getElementById(`otp-${index - 1}`);
                      prevInput?.focus();
                    }
                  }}
                  maxLength={1}
                  className="w-12 h-14 text-center text-xl font-bold border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-[#10B981]"
                />
              ))}
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
              <p className="text-xs text-blue-900">
                ℹ️ En validant, vous confirmez avoir reçu votre commande en bon état. 
                Le paiement sera immédiatement libéré au vendeur.
              </p>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => setShowOtpInput(false)}
                className="flex-1 h-11 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50"
              >
                Annuler
              </button>
              <button 
                onClick={handleValidateDelivery}
                disabled={validating || otpCode.some(d => !d)}
                className="flex-1 h-11 bg-[#10B981] text-white rounded-lg font-semibold hover:bg-[#059669] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {validating ? 'Validation...' : 'Confirmer'}
              </button>
            </div>
          </div>
        )}

        {/* Help */}
        <div className="mt-4 text-center">
          <button className="text-sm text-[#10B981] font-medium">
            Problème avec cette commande ?
          </button>
        </div>
      </div>
    </div>
  );
}
