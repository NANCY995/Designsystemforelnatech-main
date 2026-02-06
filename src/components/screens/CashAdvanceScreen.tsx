import { ArrowLeft, TrendingUp, Calendar, AlertCircle, CheckCircle, DollarSign } from 'lucide-react';
import { useState } from 'react';

export function CashAdvanceScreen({ onBack }: { onBack: () => void }) {
  const [requestedAmount, setRequestedAmount] = useState('');
  const [selectedTerm, setSelectedTerm] = useState<7 | 15 | 30>(15);
  const [step, setStep] = useState<'form' | 'review' | 'processing' | 'success'>('form');

  const userProfile = {
    creditScore: 92,
    grade: 'A+',
    maxAdvance: 350000,
    currentAdvances: 0,
    availableCredit: 350000,
    monthlyRevenue: 1250000,
    successRate: 98,
  };

  const advanceTerms = [
    { days: 7, fee: 2, label: '7 jours', feeLabel: '2%' },
    { days: 15, fee: 3, label: '15 jours', feeLabel: '3%' },
    { days: 30, fee: 5, label: '30 jours', feeLabel: '5%' },
  ];

  const amount = parseInt(requestedAmount) || 0;
  const selectedTermData = advanceTerms.find(t => t.days === selectedTerm)!;
  const fee = Math.round(amount * (selectedTermData.fee / 100));
  const totalRepayment = amount + fee;
  const repaymentDate = new Date();
  repaymentDate.setDate(repaymentDate.getDate() + selectedTerm);

  const canRequest = amount > 0 && amount <= userProfile.availableCredit && amount >= 10000;

  const handleSubmit = () => {
    if (canRequest) {
      setStep('review');
    }
  };

  const handleConfirm = () => {
    setStep('processing');
    setTimeout(() => {
      setStep('success');
    }, 2000);
  };

  const eligibilityFactors = [
    { label: 'Score crédit élevé', status: 'good', icon: '✓' },
    { label: 'Historique de paiements', status: 'good', icon: '✓' },
    { label: 'Revenus réguliers', status: 'good', icon: '✓' },
    { label: 'Aucun retard récent', status: 'good', icon: '✓' },
  ];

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
            <h1 className="font-semibold text-gray-900">Avance de trésorerie</h1>
            <p className="text-xs text-gray-600">Obtenez de l'argent instantanément</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-4">
        {step === 'form' && (
          <>
            {/* Eligibility Card */}
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 mb-6 text-white">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-white/90 text-sm">Montant disponible</p>
                  <p className="text-2xl font-bold">{userProfile.availableCredit.toLocaleString()} F</p>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                <p className="text-sm text-white/90">
                  💡 Basé sur votre score crédit <span className="font-bold">{userProfile.grade}</span> et votre historique de transactions
                </p>
              </div>
            </div>

            {/* Amount Input */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <h3 className="font-semibold text-gray-900 mb-4">Montant souhaité</h3>
              
              <div className="mb-4">
                <div className="relative">
                  <input
                    type="text"
                    inputMode="numeric"
                    value={requestedAmount}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '');
                      setRequestedAmount(value);
                    }}
                    placeholder="0"
                    className="w-full h-16 px-4 pr-16 text-2xl font-bold border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
                    FCFA
                  </span>
                </div>
                <div className="flex justify-between text-xs text-gray-600 mt-2">
                  <span>Min: 10,000 F</span>
                  <span>Max: {userProfile.availableCredit.toLocaleString()} F</span>
                </div>
              </div>

              {/* Quick amounts */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                {[50000, 100000, 200000].map((quick) => (
                  <button
                    key={quick}
                    onClick={() => setRequestedAmount(quick.toString())}
                    className="py-2 px-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    {(quick / 1000).toFixed(0)}K
                  </button>
                ))}
              </div>

              {amount > userProfile.availableCredit && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-red-800">
                    Montant supérieur à votre limite disponible
                  </p>
                </div>
              )}

              {amount > 0 && amount < 10000 && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-yellow-800">
                    Le montant minimum est de 10,000 FCFA
                  </p>
                </div>
              )}
            </div>

            {/* Repayment Terms */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <h3 className="font-semibold text-gray-900 mb-4">Délai de remboursement</h3>
              
              <div className="space-y-3">
                {advanceTerms.map((term) => {
                  const termFee = Math.round(amount * (term.fee / 100));
                  const termTotal = amount + termFee;
                  
                  return (
                    <button
                      key={term.days}
                      onClick={() => setSelectedTerm(term.days as any)}
                      className={`w-full p-4 rounded-xl border-2 transition-all ${
                        selectedTerm === term.days
                          ? 'border-[#10B981] bg-[#10B981]/5'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="text-left">
                          <p className="font-semibold text-gray-900">{term.label}</p>
                          <p className="text-xs text-gray-600">Frais: {term.feeLabel}</p>
                        </div>
                        <div className="text-right">
                          {amount > 0 ? (
                            <>
                              <p className="text-lg font-bold text-[#10B981]">{termTotal.toLocaleString()} F</p>
                              <p className="text-xs text-gray-600">à rembourser</p>
                            </>
                          ) : (
                            <p className="text-sm text-gray-500">-</p>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {amount > 0 && (
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <p className="text-xs text-blue-900">
                    💡 Date de remboursement: <span className="font-semibold">
                      {repaymentDate.toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' })}
                    </span>
                  </p>
                </div>
              )}
            </div>

            {/* Eligibility Status */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <h3 className="font-semibold text-gray-900 mb-4">Votre éligibilité</h3>
              
              <div className="space-y-3">
                {eligibilityFactors.map((factor, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      factor.status === 'good' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'
                    }`}>
                      <span className="text-xs font-bold">{factor.icon}</span>
                    </div>
                    <p className="text-sm text-gray-700">{factor.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Taux d'approbation</span>
                  <span className="text-lg font-bold text-green-600">100%</span>
                </div>
              </div>
            </div>

            {/* How it works */}
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 mb-6">
              <h4 className="font-semibold text-purple-900 mb-3">Comment ça marche ?</h4>
              <div className="space-y-2 text-sm text-purple-800">
                <p>1️⃣ Choisissez le montant et la durée</p>
                <p>2️⃣ Recevez l'argent instantanément dans votre Wallet</p>
                <p>3️⃣ Remboursement automatique à la date d'échéance</p>
                <p>4️⃣ Améliorez votre score crédit en payant à temps</p>
              </div>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={!canRequest}
              className="w-full h-12 bg-[#10B981] text-white rounded-xl font-semibold hover:bg-[#059669] transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              Demander l'avance
            </button>

            <p className="text-xs text-gray-500 text-center mt-3">
              En continuant, vous acceptez les conditions de remboursement
            </p>
          </>
        )}

        {step === 'review' && (
          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Vérifiez votre demande</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Montant demandé</span>
                  <span className="text-lg font-bold text-gray-900">{amount.toLocaleString()} F</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Frais ({selectedTermData.feeLabel})</span>
                  <span className="text-sm font-medium text-gray-900">{fee.toLocaleString()} F</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-gray-200">
                  <span className="text-sm font-semibold text-gray-900">À rembourser</span>
                  <span className="text-xl font-bold text-[#10B981]">{totalRepayment.toLocaleString()} F</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Date limite</span>
                  <span className="text-sm font-medium text-gray-900">
                    {repaymentDate.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </span>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-6">
                <p className="text-xs text-yellow-900">
                  ⚠️ Le remboursement sera automatiquement prélevé de votre Wallet à la date d'échéance. 
                  Assurez-vous d'avoir le solde suffisant pour éviter les pénalités.
                </p>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => setStep('form')}
                  className="flex-1 h-11 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50"
                >
                  Modifier
                </button>
                <button 
                  onClick={handleConfirm}
                  className="flex-1 h-11 bg-[#10B981] text-white rounded-lg font-semibold hover:bg-[#059669] transition-colors"
                >
                  Confirmer
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 'processing' && (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <div className="w-16 h-16 bg-[#10B981]/10 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <DollarSign className="w-8 h-8 text-[#10B981]" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Traitement de votre demande...</h3>
            <p className="text-sm text-gray-600 mb-6">
              Validation de votre profil crédit en cours
            </p>
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-[#10B981] rounded-full animate-[progress_2s_ease-in-out_forwards]" />
            </div>
          </div>
        )}

        {step === 'success' && (
          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-sm p-8 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Avance approuvée ! 🎉</h3>
              <p className="text-sm text-gray-600 mb-6">
                {amount.toLocaleString()} FCFA ont été ajoutés à votre Wallet
              </p>

              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Montant reçu</span>
                    <span className="font-semibold text-gray-900">{amount.toLocaleString()} F</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">À rembourser</span>
                    <span className="font-semibold text-gray-900">{totalRepayment.toLocaleString()} F</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-gray-200">
                    <span className="text-gray-600">Date limite</span>
                    <span className="font-semibold text-[#10B981]">
                      {repaymentDate.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-6">
                <p className="text-xs text-blue-900">
                  💡 Payez à temps pour améliorer votre score et accéder à des montants plus élevés !
                </p>
              </div>

              <button 
                onClick={onBack}
                className="w-full h-11 bg-[#10B981] text-white rounded-lg font-semibold hover:bg-[#059669] transition-colors"
              >
                Retour à l'accueil
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
}
