import { TrendingUp, Calendar, CheckCircle, Clock, AlertCircle, ChevronRight, Award, PlusCircle } from 'lucide-react';
import { useBusinessIntelligence } from '../../hooks/useBusinessIntelligence';

export function CreditScreen({ onNavigate }: { onNavigate: (route: any, params?: any) => void }) {
  const bi = useBusinessIntelligence();

  const creditProfile = {
    score: bi.creditScore,
    grade: bi.creditGrade,
    totalLimit: 500000,
    used: 150000,
    available: 350000,
    paymentTerms: '15 jours sans frais',
    nextTier: {
      score: 95,
      benefits: ['Crédit 30 jours', 'Limite 750,000 F', 'Taux préférentiel 2%'],
    },
  };

  const scoreFactors = [
    { label: 'Historique paiements', score: 98, weight: 35, status: 'excellent' },
    { label: 'Ancienneté plateforme', score: 85, weight: 20, status: 'good' },
    { label: 'Volume transactions', score: 92, weight: 25, status: 'excellent' },
    { label: 'Taux litiges', score: 95, weight: 15, status: 'excellent' },
    { label: 'Diversité fournisseurs', score: 78, weight: 5, status: 'good' },
  ];

  const creditHistory = [
    {
      date: '15 Jan 2026',
      action: 'Paiement à temps',
      amount: 125000,
      impact: '+2',
      type: 'positive',
    },
    {
      date: '08 Jan 2026',
      action: 'Crédit utilisé',
      amount: 85000,
      impact: '0',
      type: 'neutral',
    },
    {
      date: '28 Déc 2025',
      action: 'Paiement anticipé',
      amount: 200000,
      impact: '+3',
      type: 'positive',
    },
    {
      date: '15 Déc 2025',
      action: 'Limite augmentée',
      amount: 500000,
      impact: '+5',
      type: 'milestone',
    },
  ];

  const bnplOffers = [
    {
      product: 'Pack Riz 50kg x 10 sacs',
      merchant: 'Mamadou Store',
      totalPrice: 295000,
      monthlyPayment: 98333,
      term: '3 mois',
      interest: 0,
    },
    {
      product: 'Huile Végétale 20L x 5',
      merchant: 'Fatou SARL',
      totalPrice: 240000,
      monthlyPayment: 80000,
      term: '3 mois',
      interest: 0,
    },
  ];

  const achievements = [
    { icon: '🌟', title: 'Premier crédit', unlocked: true },
    { icon: '💯', title: '10 paiements à temps', unlocked: true },
    { icon: '📈', title: 'Score A+', unlocked: true },
    { icon: '👑', title: 'Top 5% commerçants', unlocked: false, progress: 87 },
  ];

  return (
    <div className="bg-gray-50 min-h-full pb-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 px-6 pt-4 pb-8 rounded-b-3xl">
        <h1 className="text-xl font-semibold text-white mb-2">Mon Crédit</h1>
        <p className="text-white/80 text-sm">Score basé sur vos transactions réelles</p>
      </div>

      <div className="px-6 -mt-4">
        {/* Credit Score Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="text-sm text-gray-600 mb-2">Votre Score Crédit</p>
              <div className="flex items-baseline gap-3">
                <span className="text-6xl font-bold text-blue-600">{creditProfile.score}</span>
                <div>
                  <span className="text-2xl text-gray-400">/100</span>
                  <div className="mt-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold inline-block">
                    {creditProfile.grade}
                  </div>
                </div>
              </div>
            </div>
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
              <Award className="w-10 h-10 text-white" />
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between text-xs text-gray-600 mb-2">
              <span>Score actuel</span>
              <span>Prochain palier: {creditProfile.nextTier.score}</span>
            </div>
            <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all"
                style={{ width: `${creditProfile.score}%` }}
              />
            </div>
            <p className="text-xs text-gray-600 mt-2">
              +{creditProfile.nextTier.score - creditProfile.score} points pour débloquer les avantages Premium
            </p>
          </div>

          {/* Credit Limit */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-600 mb-1">Limite totale</p>
              <p className="text-lg font-bold text-gray-900">{(creditProfile.totalLimit / 1000).toFixed(0)}K</p>
            </div>
            <div className="text-center p-3 bg-red-50 rounded-lg">
              <p className="text-xs text-gray-600 mb-1">Utilisé</p>
              <p className="text-lg font-bold text-red-600">{(creditProfile.used / 1000).toFixed(0)}K</p>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <p className="text-xs text-gray-600 mb-1">Disponible</p>
              <p className="text-lg font-bold text-green-600">{(creditProfile.available / 1000).toFixed(0)}K</p>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <button
              onClick={() => onNavigate('cash-advance')}
              className="w-full h-11 bg-blue-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
            >
              <PlusCircle className="w-5 h-5" />
              Obtenir une avance rapide
            </button>
          </div>
        </div>

        {/* Next Tier Benefits */}
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 mb-6">
          <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
            <span className="text-xl">👑</span>
            Débloquez le niveau Premium
          </h3>
          <div className="space-y-2 mb-4">
            {creditProfile.nextTier.benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-2 text-white/90 text-sm">
                <CheckCircle className="w-4 h-4 flex-shrink-0" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
          <button className="w-full h-11 bg-white text-purple-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
            Comment améliorer mon score ?
          </button>
        </div>

        {/* Score Factors */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Facteurs de score</h3>
          <div className="space-y-4">
            {scoreFactors.map((factor, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-700">{factor.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-900">{factor.score}%</span>
                    <span className={`w-2 h-2 rounded-full ${factor.status === 'excellent' ? 'bg-green-500' :
                      factor.status === 'good' ? 'bg-blue-500' :
                        'bg-yellow-500'
                      }`} />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${factor.status === 'excellent' ? 'bg-green-500' :
                        factor.status === 'good' ? 'bg-blue-500' :
                          'bg-yellow-500'
                        }`}
                      style={{ width: `${factor.score}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-500">{factor.weight}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* BNPL Offers */}
        <div className="mb-6">
          <h3 className="font-semibold text-gray-900 mb-3">Achetez maintenant, payez plus tard</h3>
          <div className="space-y-3">
            {bnplOffers.map((offer, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 text-sm mb-1">{offer.product}</h4>
                      <p className="text-xs text-gray-600">{offer.merchant}</p>
                    </div>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                      0% intérêt
                    </span>
                  </div>

                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-2xl font-bold text-gray-900">{offer.totalPrice.toLocaleString()}</span>
                    <span className="text-sm text-gray-500">FCFA</span>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-3 mb-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Paiement mensuel</p>
                        <p className="text-lg font-bold text-[#10B981]">{offer.monthlyPayment.toLocaleString()} F</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-600 mb-1">Durée</p>
                        <p className="text-lg font-bold text-gray-900">{offer.term}</p>
                      </div>
                    </div>
                  </div>

                  <button className="w-full h-10 bg-[#10B981] text-white rounded-lg text-sm font-semibold hover:bg-[#059669] transition-colors">
                    Commander en 3x
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Credit History */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Historique crédit</h3>
            <button className="text-sm text-[#10B981] font-medium">Tout voir</button>
          </div>
          <div className="space-y-3">
            {creditHistory.map((entry, index) => (
              <div key={index} className="flex items-start gap-3 pb-3 border-b border-gray-100 last:border-0">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${entry.type === 'positive' ? 'bg-green-100' :
                  entry.type === 'milestone' ? 'bg-purple-100' :
                    'bg-gray-100'
                  }`}>
                  {entry.type === 'positive' ? <CheckCircle className="w-4 h-4 text-green-600" /> :
                    entry.type === 'milestone' ? <Award className="w-4 h-4 text-purple-600" /> :
                      <Clock className="w-4 h-4 text-gray-600" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{entry.action}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-xs text-gray-600">{entry.date}</p>
                    {entry.amount > 0 && (
                      <>
                        <span className="text-xs text-gray-400">•</span>
                        <p className="text-xs text-gray-600">{entry.amount.toLocaleString()} F</p>
                      </>
                    )}
                  </div>
                </div>
                {entry.impact !== '0' && (
                  <span className={`text-sm font-semibold ${entry.type === 'positive' || entry.type === 'milestone'
                    ? 'text-green-600'
                    : 'text-gray-600'
                    }`}>
                    {entry.impact}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Succès débloqués</h3>
          <div className="grid grid-cols-2 gap-3">
            {achievements.map((achievement, index) => (
              <div key={index} className={`p-4 rounded-xl border-2 ${achievement.unlocked
                ? 'bg-gradient-to-br from-[#10B981]/10 to-[#059669]/10 border-[#10B981]'
                : 'bg-gray-50 border-gray-200'
                }`}>
                <div className="text-3xl mb-2 text-center">{achievement.icon}</div>
                <p className={`text-xs text-center font-medium ${achievement.unlocked ? 'text-gray-900' : 'text-gray-500'
                  }`}>
                  {achievement.title}
                </p>
                {!achievement.unlocked && achievement.progress && (
                  <div className="mt-2">
                    <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#10B981] rounded-full"
                        style={{ width: `${achievement.progress}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-500 text-center mt-1">{achievement.progress}%</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
