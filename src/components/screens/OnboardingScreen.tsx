import { useState } from 'react';
import { ChevronRight, TrendingUp, Shield, CreditCard, CheckCircle } from 'lucide-react';

export function OnboardingScreen({ onComplete }: { onComplete: () => void }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [userType, setUserType] = useState<'buyer' | 'seller' | null>(null);

  const slides = [
    {
      icon: '🇹🇬',
      title: 'Bienvenue sur Elna Tech',
      subtitle: 'La plateforme B2B qui structure le commerce au Togo',
      description: 'Connectez-vous avec des fournisseurs et clients de confiance. Accédez à des prix transparents et payez en toute sécurité.',
    },
    {
      icon: '📊',
      title: 'Prix transparents',
      subtitle: 'Niveau 1 : Découverte de marché',
      description: 'Comparez les prix en temps réel de tous les vendeurs. Historique des prix, tendances et alertes pour optimiser vos achats.',
      features: [
        'Prix vérifiés par agents terrain',
        'Comparaison instantanée',
        'Tendances de marché',
      ],
    },
    {
      icon: '🔒',
      title: 'Paiement sécurisé',
      subtitle: 'Niveau 2 : Système de séquestre',
      description: 'Votre argent est protégé. Paiement bloqué en escrow jusqu\'à validation de livraison avec code OTP.',
      features: [
        'Escrow 100% sécurisé',
        'Validation OTP obligatoire',
        'Flooz & T-Money intégrés',
      ],
    },
    {
      icon: '💳',
      title: 'Accès au crédit',
      subtitle: 'Niveau 3 : Scoring intelligent',
      description: 'Votre historique de transactions construit votre score crédit. Débloquez des avances, du crédit et du BNPL.',
      features: [
        'Score basé sur vos transactions réelles',
        'Avances de trésorerie instantanées',
        'Achetez maintenant, payez plus tard',
      ],
    },
  ];

  const currentSlide = slides[currentStep];

  const handleNext = () => {
    if (currentStep < slides.length - 1) {
      setCurrentStep(currentStep + 1);
    } else if (userType) {
      onComplete();
    }
  };

  const handleSkip = () => {
    setCurrentStep(slides.length - 1);
  };

  return (
    <div className="bg-gray-50 min-h-full flex flex-col">
      {/* Progress Bar */}
      <div className="bg-white px-6 pt-4 pb-2">
        <div className="flex gap-2">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`flex-1 h-1 rounded-full transition-all ${
                index <= currentStep ? 'bg-[#10B981]' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col px-6 py-8">
        {/* Icon */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-[#10B981] to-[#059669] rounded-3xl flex items-center justify-center text-5xl mx-auto mb-6 shadow-lg">
            {currentSlide.icon}
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {currentSlide.title}
          </h1>
          <p className="text-sm text-[#10B981] font-semibold mb-3">
            {currentSlide.subtitle}
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            {currentSlide.description}
          </p>
        </div>

        {/* Features */}
        {currentSlide.features && (
          <div className="space-y-3 mb-8">
            {currentSlide.features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <p className="text-sm text-gray-700">{feature}</p>
              </div>
            ))}
          </div>
        )}

        {/* User Type Selection (Last slide) */}
        {currentStep === slides.length - 1 && (
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-3">Je suis un :</h3>
            <div className="space-y-3">
              <button
                onClick={() => setUserType('buyer')}
                className={`w-full p-4 rounded-xl border-2 transition-all ${
                  userType === 'buyer'
                    ? 'border-[#10B981] bg-[#10B981]/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-2xl">
                    🛒
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-semibold text-gray-900">Acheteur / Détaillant</p>
                    <p className="text-xs text-gray-600">Je cherche des fournisseurs fiables</p>
                  </div>
                  {userType === 'buyer' && (
                    <CheckCircle className="w-6 h-6 text-[#10B981]" />
                  )}
                </div>
              </button>

              <button
                onClick={() => setUserType('seller')}
                className={`w-full p-4 rounded-xl border-2 transition-all ${
                  userType === 'seller'
                    ? 'border-[#10B981] bg-[#10B981]/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-2xl">
                    🏪
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-semibold text-gray-900">Vendeur / Grossiste</p>
                    <p className="text-xs text-gray-600">Je veux vendre mes produits</p>
                  </div>
                  {userType === 'seller' && (
                    <CheckCircle className="w-6 h-6 text-[#10B981]" />
                  )}
                </div>
              </button>
            </div>
          </div>
        )}

        <div className="mt-auto">
          {/* Navigation Buttons */}
          <div className="flex gap-3">
            {currentStep < slides.length - 1 && (
              <button
                onClick={handleSkip}
                className="flex-1 h-12 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50"
              >
                Passer
              </button>
            )}
            <button
              onClick={handleNext}
              disabled={currentStep === slides.length - 1 && !userType}
              className="flex-1 h-12 bg-[#10B981] text-white rounded-xl font-semibold hover:bg-[#059669] transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {currentStep === slides.length - 1 ? 'Commencer' : 'Suivant'}
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Indicator Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentStep(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentStep ? 'bg-[#10B981] w-6' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
