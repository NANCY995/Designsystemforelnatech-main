import { ArrowLeft, Wallet, CreditCard, Shield, CheckCircle, AlertCircle, Phone, WifiOff, Download } from 'lucide-react';
import { useState } from 'react';
import confetti from 'canvas-confetti';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import { useSyncQueue } from '../../hooks/useSyncQueue';
import { useBusinessIntelligence } from '../../hooks/useBusinessIntelligence';
import { TransactionReceipt, ReceiptData } from '../TransactionReceipt';

export function PaymentScreen({ amount, onBack, onSuccess }: {
  amount: number;
  onBack: () => void;
  onSuccess: () => void;
}) {
  const isOnline = useOnlineStatus();
  const { addToQueue } = useSyncQueue();
  const [selectedMethod, setSelectedMethod] = useState<'flooz' | 'tmoney' | 'wallet' | 'ussd' | null>(null);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [processing, setProcessing] = useState(false);
  const [step, setStep] = useState<'select' | 'confirm' | 'processing' | 'ussd_instruction' | 'success'>('select');
  const [copied, setCopied] = useState(false);
  const [receiptRef, setReceiptRef] = useState<string | null>(null);
  const [showReceipt, setShowReceipt] = useState(false);
  const [receiptData, setReceiptData] = useState<ReceiptData | null>(null);

  const walletBalance = 2450000;
  const escrowFee = Math.round(amount * 0.01); // 1% escrow fee
  const totalAmount = amount + escrowFee;

  const paymentMethods = [
    {
      id: 'flooz',
      name: 'Flooz (Moov)',
      icon: 'F',
      color: 'from-[#00A859] to-[#008A48]',
      textColor: 'text-[#00A859]',
      bgColor: 'bg-[#00A859]',
      available: isOnline, // Only available online
      description: isOnline ? 'Paiement direct in-app' : 'Non disponible hors-ligne'
    },
    {
      id: 'tmoney',
      name: 'T-Money (Togocom)',
      icon: 'T',
      color: 'from-[#FF6B00] to-[#E66000]',
      textColor: 'text-[#FF6B00]',
      bgColor: 'bg-[#FF6B00]',
      available: isOnline, // Only available online
      description: isOnline ? 'Paiement direct in-app' : 'Non disponible hors-ligne'
    },
    {
      id: 'wallet',
      name: 'Wallet Elna Tech',
      icon: '💰',
      color: 'from-[#10B981] to-[#059669]',
      textColor: 'text-[#10B981]',
      bgColor: 'bg-[#10B981]',
      available: walletBalance >= totalAmount,
      balance: walletBalance,
      description: 'Solde disponible'
    },
    {
      id: 'ussd',
      name: 'Paiement USSD (Hors-ligne)',
      icon: <Phone className="w-6 h-6" />,
      color: 'from-gray-700 to-gray-900',
      textColor: 'text-gray-800',
      bgColor: 'bg-gray-800',
      available: true,
      description: 'Sans connexion internet'
    }
  ];

  const handleProceedToConfirm = () => {
    if (selectedMethod === 'wallet') {
      setStep('confirm');
    } else if (selectedMethod === 'ussd') {
      setStep('ussd_instruction');
    } else {
      setStep('confirm');
    }
  };

  const getUSSDCode = () => {
    // Simulation codes
    return `*145*22890000000*${totalAmount}#`;
  };

  const handleUSSDPayment = () => {
    window.location.href = `tel:${getUSSDCode()}`;
    // After dialing, we ask user to confirm they sent it
  };

  const copyUSSDCode = async () => {
    try {
      await navigator.clipboard.writeText(getUSSDCode());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { }
  };

  const handleConfirmUSSD = () => {
    // Add to sync queue for later verification
    addToQueue({
      type: 'PAYMENT_CONFIRMATION',
      data: {
        amount: totalAmount,
        method: 'USSD',
        timestamp: Date.now()
      }
    });

    // Show success immediately (optimistic UI)
    handleConfirmPayment();
  };

  const { creditScore, creditGrade } = useBusinessIntelligence();

  const handleConfirmPayment = () => {
    setProcessing(true);
    setStep('processing');

    setTimeout(() => {
      setProcessing(false);
      const reference = `ELNA-${Date.now()}`;
      setReceiptRef(reference);

      // 1. Save local receipt
      try {
        const receipts = JSON.parse(localStorage.getItem('elna_receipts') || '[]');
        const receipt = {
          reference,
          amount: totalAmount,
          method: selectedMethod,
          timestamp: Date.now(),
        };
        receipts.push(receipt);
        localStorage.setItem('elna_receipts', JSON.stringify(receipts.slice(-100)));
      } catch { }

      // 2. Add PAYMENT item to sync queue
      addToQueue({
        type: 'PAYMENT_RECEIPT',
        data: { reference, amount: totalAmount, method: selectedMethod },
      });

      // 3. Add ORDER item to sync queue (linking order to this payment)
      // We include the credit score at order time to sync it to Supabase
      addToQueue({
        type: 'ORDER',
        data: {
          orderNumber: reference.replace('ELNA-', 'TG-'),
          buyerId: '99e69c9b-6b7d-4c3e-9b6b-7d4c3e9b6b7d', // Mock buyer UUID
          sellerId: '8d2a3c4b-5e6f-7a8b-9c0d-1e2f3a4b5c6d', // Mock seller UUID
          subtotal: amount,
          total: totalAmount,
          address: 'Marché de Hedzranawoé, Lomé',
          zone: 'Hedzranawoé',
          method: selectedMethod,
          creditScore,
          creditGrade
        }
      });

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10B981', '#3B82F6', '#F59E0B']
      });

      // Set receipt data
      setReceiptData({
        reference,
        type: 'payment',
        amount: totalAmount,
        date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
        time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
        method: selectedMethod === 'wallet' ? 'Wallet Elna Tech' :
          selectedMethod === 'flooz' ? 'Flooz (Moov)' :
            selectedMethod === 'tmoney' ? 'T-Money (Togocom)' : 'USSD',
        fee: escrowFee,
        status: 'completed'
      });

      setStep('success');
    }, 3000);
  };

  return (
    <div className="bg-gray-50 min-h-full">
      {/* Header */}
      <div className="bg-white px-6 pt-4 pb-4 border-b border-gray-200 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100"
            >
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <div>
              <h1 className="font-semibold text-gray-900 leading-tight">Paiement sécurisé</h1>
              {!isOnline && (
                <span className="text-[10px] text-orange-600 font-medium flex items-center gap-1 mt-0.5">
                  <WifiOff className="w-3 h-3" />
                  Mode Hors-ligne activé
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-4">
        {/* Amount Summary */}
        <div className="bg-gradient-to-br from-[#10B981] to-[#059669] rounded-2xl p-6 mb-6 text-white">
          <p className="text-white/80 text-sm mb-2">Montant à payer</p>
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-4xl font-bold">{totalAmount.toLocaleString()}</span>
            <span className="text-lg">FCFA</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-white/80">Commande</span>
              <span>{amount.toLocaleString()} F</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-white/80">Frais séquestre (1%)</span>
              <span>{escrowFee.toLocaleString()} F</span>
            </div>
          </div>
        </div>

        {step === 'select' && (
          <>
            {/* Escrow Info */}
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 mb-6">
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-purple-900 mb-1">
                    Paiement 100% sécurisé
                  </h3>
                  <p className="text-xs text-purple-800">
                    Votre argent est bloqué en séquestre et ne sera libéré au vendeur qu'après validation de livraison avec votre code OTP.
                  </p>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">Choisissez votre mode de paiement</h3>
              <div className="space-y-3">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => method.available && setSelectedMethod(method.id as any)}
                    disabled={!method.available}
                    className={`w-full p-4 rounded-xl border-2 transition-all ${selectedMethod === method.id
                      ? `border-${method.textColor} bg-${method.textColor}/5`
                      : 'border-gray-200 hover:border-gray-300'
                      } ${!method.available ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 bg-gradient-to-br ${method.color} rounded-xl flex items-center justify-center text-white text-xl font-bold flex-shrink-0`}>
                        {method.icon}
                      </div>
                      <div className="flex-1 text-left">
                        <p className="font-semibold text-gray-900">{method.name}</p>
                        {method.id === 'wallet' && (
                          <p className="text-xs text-gray-600 mt-1">
                            Solde: {method.balance?.toLocaleString()} F
                          </p>
                        )}
                        {!method.available && method.id === 'wallet' && (
                          <p className="text-xs text-red-600 mt-1">Solde insuffisant</p>
                        )}
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedMethod === method.id
                        ? `border-${method.textColor} ${method.bgColor}`
                        : 'border-gray-300'
                        }`}>
                        {selectedMethod === method.id && (
                          <CheckCircle className="w-4 h-4 text-white" />
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Phone Number Input (for mobile money) */}
            {(selectedMethod === 'flooz' || selectedMethod === 'tmoney') && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Numéro de téléphone
                </label>
                <div className="flex gap-2">
                  <div className="flex items-center gap-2 px-3 h-12 border border-gray-300 rounded-lg bg-gray-50">
                    <span className="text-xl">🇹🇬</span>
                    <span className="text-gray-700 font-medium">+228</span>
                  </div>
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '');
                      if (value.length <= 8) {
                        setPhoneNumber(value);
                      }
                    }}
                    placeholder="00 00 00 00"
                    maxLength={8}
                    className="flex-1 h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                  />
                </div>
              </div>
            )}

            {/* Continue Button */}
            <button
              onClick={handleProceedToConfirm}
              disabled={!selectedMethod || ((selectedMethod === 'flooz' || selectedMethod === 'tmoney') && phoneNumber.length !== 8)}
              className="w-full h-12 bg-[#10B981] text-white rounded-xl font-semibold hover:bg-[#059669] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continuer
            </button>
          </>
        )}

        {step === 'confirm' && (
          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Confirmez votre paiement</h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Méthode</span>
                  <span className="text-sm font-medium text-gray-900">
                    {paymentMethods.find(m => m.id === selectedMethod)?.name}
                  </span>
                </div>
                {(selectedMethod === 'flooz' || selectedMethod === 'tmoney') && (
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Numéro</span>
                    <span className="text-sm font-medium text-gray-900">+228 {phoneNumber}</span>
                  </div>
                )}
                <div className="flex justify-between pt-3 border-t border-gray-200">
                  <span className="text-sm font-semibold text-gray-900">Total</span>
                  <span className="text-lg font-bold text-[#10B981]">{totalAmount.toLocaleString()} F</span>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                <p className="text-xs text-blue-900">
                  {selectedMethod === 'wallet'
                    ? '💡 Le montant sera débité de votre Wallet et placé en séquestre jusqu\'à validation de livraison.'
                    : `💡 Vous allez recevoir une notification ${selectedMethod === 'flooz' ? 'Flooz' : 'T-Money'} pour confirmer le paiement.`
                  }
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep('select')}
                  className="flex-1 h-11 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50"
                >
                  Retour
                </button>
                <button
                  onClick={handleConfirmPayment}
                  className="flex-1 h-11 bg-[#10B981] text-white rounded-lg font-semibold hover:bg-[#059669] transition-colors"
                >
                  Confirmer
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 'ussd_instruction' && (
          <div className="bg-white rounded-xl shadow-sm p-6 space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-gray-700" />
              </div>
              <h3 className="font-semibold text-gray-900 text-lg mb-2">Paiement Hors-ligne (USSD)</h3>
              <p className="text-sm text-gray-600">
                Vous n'avez pas internet ? Pas de problème. Composez le code ci-dessous pour payer via votre opérateur.
              </p>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-center space-y-3">
              <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Code à composer</p>
              <div className="font-mono text-2xl font-bold text-gray-900 tracking-wider">
                {getUSSDCode()}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleUSSDPayment}
                  className="flex-1 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-800 flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  Composer maintenant
                </button>
                <button
                  onClick={copyUSSDCode}
                  className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50"
                  aria-label="Copier le code USSD"
                >
                  {copied ? 'Copié ✓' : 'Copier le code'}
                </button>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <div className="flex gap-2">
                <AlertCircle className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-yellow-800">
                  Une fois le paiement effectué sur votre téléphone, cliquez sur "J'ai payé" ci-dessous. Nous vérifierons la transaction dès que la connexion sera rétablie.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep('select')}
                className="flex-1 h-12 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50"
              >
                Retour
              </button>
              <button
                onClick={handleConfirmUSSD}
                className="flex-1 h-12 bg-[#10B981] text-white rounded-xl font-semibold hover:bg-[#059669] transition-colors shadow-lg shadow-[#10B981]/20"
              >
                J'ai payé
              </button>
            </div>
          </div>
        )}

        {step === 'processing' && (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <div className="w-16 h-16 bg-[#10B981]/10 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Wallet className="w-8 h-8 text-[#10B981]" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Traitement en cours...</h3>
            <p className="text-sm text-gray-600 mb-6">
              {selectedMethod === 'wallet'
                ? 'Validation de votre paiement par Wallet'
                : `Vérifiez votre téléphone pour la notification ${selectedMethod === 'flooz' ? 'Flooz' : 'T-Money'}`
              }
            </p>
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-[#10B981] rounded-full animate-[progress_2s_ease-in-out]" style={{
                animation: 'progress 2s ease-in-out forwards',
              }} />
            </div>
          </div>
        )}

        {/* Security Info */}
        {step === 'select' && (
          <div className="mt-6">
            <div className="flex items-center justify-center gap-2 text-xs text-gray-600 mb-2">
              <Shield className="w-4 h-4" />
              <span>Paiement sécurisé par Elna Tech</span>
            </div>
            <p className="text-xs text-gray-500 text-center">
              Vos données bancaires sont protégées et ne sont jamais stockées
            </p>
          </div>
        )}

        {step === 'success' && (
          <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
            <h3 className="font-semibold text-gray-900">Reçu de paiement</h3>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Référence</span>
                <span className="font-mono font-semibold">{receiptRef}</span>
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-gray-600">Montant</span>
                <span className="font-semibold">{totalAmount.toLocaleString()} F</span>
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-gray-600">Mode</span>
                <span className="font-semibold">{selectedMethod?.toUpperCase()}</span>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowReceipt(true)}
                className="flex-1 h-11 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Voir le reçu
              </button>
              <button
                onClick={onSuccess}
                className="flex-1 h-11 bg-[#10B981] text-white rounded-lg font-semibold hover:bg-[#059669] transition-colors"
              >
                Terminer
              </button>
            </div>
          </div>
        )}
      </div>

      {showReceipt && receiptData && (
        <TransactionReceipt data={receiptData} onClose={() => setShowReceipt(false)} />
      )}

      <style>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
}
