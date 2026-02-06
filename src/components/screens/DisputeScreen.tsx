import { ArrowLeft, AlertCircle, FileText, Camera, Send, Clock, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export function DisputeScreen({ orderId, onBack }: { orderId: string; onBack: () => void }) {
  const [step, setStep] = useState<'form' | 'submitted'>('form');
  const [reason, setReason] = useState('');
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);

  const order = {
    id: 'TG-2451',
    date: '24 janvier 2026',
    merchant: 'Mamadou Store',
    total: 189100,
    items: [
      { name: 'Riz parfumé 50kg', qty: 3, price: 29500 },
      { name: 'Huile végétale 20L', qty: 2, price: 48000 },
    ],
  };

  const disputeReasons = [
    { value: 'not_received', label: 'Commande non reçue', icon: '📦' },
    { value: 'incomplete', label: 'Commande incomplète', icon: '❌' },
    { value: 'damaged', label: 'Produits endommagés', icon: '💔' },
    { value: 'wrong_product', label: 'Mauvais produit', icon: '🔄' },
    { value: 'quality', label: 'Qualité non conforme', icon: '⭐' },
    { value: 'other', label: 'Autre raison', icon: '💬' },
  ];

  const handleSubmit = () => {
    if (reason && description.length >= 20) {
      setStep('submitted');
    }
  };

  return (
    <div className="bg-gray-50 min-h-full">
      {/* Header */}
      <div className="bg-white px-6 pt-4 pb-4 border-b border-gray-200 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <div>
            <h1 className="font-semibold text-gray-900">Ouvrir un litige</h1>
            <p className="text-xs text-gray-600">Commande #{order.id}</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        {step === 'form' ? (
          <>
            {/* Alert */}
            <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 mb-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-orange-900 mb-1">
                    Important
                  </h3>
                  <p className="text-xs text-orange-800">
                    Un agent Elna Tech examinera votre litige dans les 24h. 
                    Le montant en escrow restera bloqué pendant l'enquête.
                  </p>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">Commande concernée</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Numéro</span>
                  <span className="font-medium text-gray-900">{order.id}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Date</span>
                  <span className="font-medium text-gray-900">{order.date}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Vendeur</span>
                  <span className="font-medium text-gray-900">{order.merchant}</span>
                </div>
                <div className="flex justify-between text-sm pt-2 border-t border-gray-200">
                  <span className="text-gray-600">Montant</span>
                  <span className="font-bold text-gray-900">{order.total.toLocaleString()} F</span>
                </div>
              </div>
            </div>

            {/* Reason Selection */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">Quel est le problème ?</h3>
              <div className="space-y-3">
                {disputeReasons.map((item) => (
                  <button
                    key={item.value}
                    onClick={() => setReason(item.value)}
                    className={`w-full p-4 rounded-xl border-2 transition-all ${
                      reason === item.value
                        ? 'border-[#10B981] bg-[#10B981]/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                        {item.icon}
                      </div>
                      <div className="flex-1 text-left">
                        <p className="font-medium text-gray-900">{item.label}</p>
                      </div>
                      {reason === item.value && (
                        <CheckCircle className="w-6 h-6 text-[#10B981]" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Décrivez le problème en détail *
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Expliquez ce qui s'est passé, quand cela s'est produit, et tout autre détail important..."
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent resize-none"
              />
              <p className="text-xs text-gray-500 mt-1">
                {description.length}/500 caractères (minimum 20)
              </p>
            </div>

            {/* Photos */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <label className="block text-sm font-semibold text-gray-900">
                  Photos de preuve (optionnel)
                </label>
                <span className="text-xs text-gray-600">{photos.length}/5</span>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {photos.map((photo, index) => (
                  <div key={index} className="aspect-square bg-gray-100 rounded-lg overflow-hidden relative">
                    <img src={photo} alt="" className="w-full h-full object-cover" />
                    <button
                      onClick={() => setPhotos(photos.filter((_, i) => i !== index))}
                      className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs"
                    >
                      ×
                    </button>
                  </div>
                ))}
                {photos.length < 5 && (
                  <button className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center gap-1 text-gray-600 hover:border-[#10B981] hover:text-[#10B981] transition-colors">
                    <Camera className="w-5 h-5" />
                    <span className="text-xs">Ajouter</span>
                  </button>
                )}
              </div>
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
              <h4 className="text-sm font-semibold text-blue-900 mb-2">
                Processus de résolution
              </h4>
              <div className="space-y-2 text-xs text-blue-800">
                <p>1️⃣ Soumission de votre litige</p>
                <p>2️⃣ Examen par un agent (24-48h)</p>
                <p>3️⃣ Contact du vendeur pour sa version</p>
                <p>4️⃣ Décision finale et action (remboursement ou livraison)</p>
              </div>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={!reason || description.length < 20}
              className="w-full h-12 bg-[#10B981] text-white rounded-xl font-semibold hover:bg-[#059669] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <FileText className="w-5 h-5" />
              Soumettre le litige
            </button>
          </>
        ) : (
          /* Success State */
          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-sm p-8 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Litige enregistré</h3>
              <p className="text-sm text-gray-600 mb-6">
                Numéro de référence : <span className="font-semibold text-gray-900">LIT-{Date.now().toString().slice(-6)}</span>
              </p>

              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <div className="flex items-start gap-3 mb-4">
                  <Clock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-left">
                    <p className="text-sm font-semibold text-gray-900 mb-1">
                      Prochaines étapes
                    </p>
                    <p className="text-xs text-gray-600">
                      Un agent vous contactera par SMS dans les 24h pour examiner votre cas.
                      Le montant de {order.total.toLocaleString()} F reste sécurisé en escrow.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button 
                  onClick={onBack}
                  className="w-full h-11 bg-[#10B981] text-white rounded-lg font-semibold hover:bg-[#059669] transition-colors"
                >
                  Retour aux commandes
                </button>
                <button className="w-full h-11 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50">
                  Voir tous mes litiges
                </button>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
              <p className="text-sm text-yellow-900">
                💡 <strong>Conseil :</strong> Restez joignable par téléphone. 
                L'agent peut avoir besoin d'informations supplémentaires pour résoudre votre litige rapidement.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
