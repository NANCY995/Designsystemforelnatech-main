import { Search, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

export function InputsSection() {
  const [showPassword, setShowPassword] = useState(false);
  const [otpValues, setOtpValues] = useState(['', '', '', '', '', '']);
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleOtpChange = (index: number, value: string) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtpValues = [...otpValues];
      newOtpValues[index] = value;
      setOtpValues(newOtpValues);
      
      // Auto-focus next input
      if (value && index < 5) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        nextInput?.focus();
      }
    }
  };

  return (
    <div className="p-6 lg:p-12 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">Inputs & Formulaires</h1>
        <p className="text-gray-600">
          Champs de saisie adaptés au contexte mobile avec validation claire et messages d'erreur
        </p>
      </div>

      {/* Text Input */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Text Input</h2>
        <div className="bg-white border border-gray-200 rounded-xl p-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Default State */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom du produit
              </label>
              <input
                type="text"
                placeholder="Ex: Riz parfumé 50kg"
                className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-2">État par défaut</p>
            </div>

            {/* Filled State */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom du produit
              </label>
              <input
                type="text"
                value="Riz parfumé 50kg"
                readOnly
                className="w-full h-12 px-4 border border-gray-300 rounded-lg bg-white"
              />
              <p className="text-xs text-gray-500 mt-2">État rempli</p>
            </div>

            {/* Focus State */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Prix unitaire (FCFA)
              </label>
              <input
                type="text"
                placeholder="Ex: 25000"
                className="w-full h-12 px-4 border-2 border-[#10B981] rounded-lg outline-none ring-2 ring-[#10B981]/20"
              />
              <p className="text-xs text-gray-500 mt-2">État focus (interaction)</p>
            </div>

            {/* Error State */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Numéro de téléphone
              </label>
              <input
                type="text"
                value="123"
                readOnly
                className="w-full h-12 px-4 border-2 border-red-500 rounded-lg bg-red-50"
              />
              <p className="text-xs text-red-600 mt-2 flex items-center gap-1">
                <span>⚠️</span>
                Numéro invalide. Format attendu: 00 00 00 00
              </p>
            </div>

            {/* Success State */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Code promo
              </label>
              <input
                type="text"
                value="ELNA2025"
                readOnly
                className="w-full h-12 px-4 border-2 border-[#10B981] rounded-lg bg-green-50"
              />
              <p className="text-xs text-[#10B981] mt-2 flex items-center gap-1">
                <span>✓</span>
                Code valide - 10% de réduction appliquée
              </p>
            </div>

            {/* Disabled State */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Email (optionnel)
              </label>
              <input
                type="text"
                placeholder="Non disponible"
                disabled
                className="w-full h-12 px-4 border border-gray-200 rounded-lg bg-gray-100 text-gray-400 cursor-not-allowed"
              />
              <p className="text-xs text-gray-400 mt-2">État désactivé</p>
            </div>
          </div>
        </div>
      </div>

      {/* Phone Input */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Phone Input (Spécifique Togo)</h2>
        <div className="bg-white border border-gray-200 rounded-xl p-8">
          <div className="max-w-md">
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
            <p className="text-xs text-gray-500 mt-2">
              Format: 8 chiffres (ex: 90 12 34 56 pour Moov, 70 12 34 56 pour Togocom)
            </p>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-900">
                <strong>💡 Contexte local :</strong> Au Togo, les numéros Moov commencent par 90/91/96/97, 
                et Togocom par 70/79/90. L'indicatif pays est +228.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* OTP Input */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">OTP Input (Validation Livraison)</h2>
        <div className="bg-white border border-gray-200 rounded-xl p-8">
          <div className="max-w-md">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Code de livraison (6 chiffres)
            </label>
            <div className="flex gap-2 justify-between">
              {otpValues.map((value, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  inputMode="numeric"
                  value={value}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Backspace' && !value && index > 0) {
                      const prevInput = document.getElementById(`otp-${index - 1}`);
                      prevInput?.focus();
                    }
                  }}
                  maxLength={1}
                  className="w-12 h-14 text-center text-xl font-semibold border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-[#10B981]"
                />
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Entrez le code reçu du livreur pour confirmer la réception
            </p>

            <div className="mt-6 space-y-3">
              <button className="w-full h-11 bg-[#10B981] text-white rounded-lg font-medium hover:bg-[#059669] transition-colors">
                Valider la livraison
              </button>
              <button className="w-full h-11 text-[#10B981] rounded-lg font-medium hover:bg-[#10B981]/10 transition-colors">
                Renvoyer le code (45s)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Search Bar</h2>
        <div className="bg-white border border-gray-200 rounded-xl p-8">
          <div className="max-w-2xl">
            {/* Default Search */}
            <div className="mb-6">
              <p className="text-sm font-medium text-gray-700 mb-3">Recherche standard</p>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="search"
                  placeholder="Rechercher un produit..."
                  className="w-full h-12 pl-12 pr-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                />
              </div>
            </div>

            {/* Search with Recent Searches */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Avec suggestions</p>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="search"
                  placeholder="Rechercher un produit..."
                  className="w-full h-12 pl-12 pr-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                />
              </div>
              
              <div className="mt-2 bg-white border border-gray-200 rounded-lg shadow-lg">
                <div className="p-3 border-b border-gray-200">
                  <p className="text-xs font-medium text-gray-500 uppercase">Recherches récentes</p>
                </div>
                <div className="divide-y divide-gray-100">
                  {['Riz 50kg', 'Huile végétale', 'Sucre blanc'].map((term) => (
                    <button
                      key={term}
                      className="w-full px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
                    >
                      <Search className="w-4 h-4 text-gray-400" />
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Password Input */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Password Input</h2>
        <div className="bg-white border border-gray-200 rounded-xl p-8">
          <div className="max-w-md">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mot de passe
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Entrez votre mot de passe"
                className="w-full h-12 px-4 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Minimum 8 caractères, 1 majuscule, 1 chiffre
            </p>
          </div>
        </div>
      </div>

      {/* Select / Dropdown */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Select / Dropdown</h2>
        <div className="bg-white border border-gray-200 rounded-xl p-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Catégorie de produit
              </label>
              <select className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent appearance-none bg-white bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIiIGhlaWdodD0iOCIgdmlld0JveD0iMCAwIDEyIDgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik0xIDFMNiA2TDExIDEiIHN0cm9rZT0iIzZCNzI4MCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+Cg==')] bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10">
                <option value="">Sélectionner une catégorie</option>
                <option value="cereales">Céréales & Grains</option>
                <option value="huiles">Huiles & Graisses</option>
                <option value="sucre">Sucre & Édulcorants</option>
                <option value="boissons">Boissons</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Zone de livraison
              </label>
              <select className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent appearance-none bg-white bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIiIGhlaWdodD0iOCIgdmlld0JveD0iMCAwIDEyIDgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik0xIDFMNiA2TDExIDEiIHN0cm9rZT0iIzZCNzI4MCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+Cg==')] bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10">
                <option value="">Sélectionner une zone</option>
                <option value="tokoin">Tokoin</option>
                <option value="adidogome">Adidogomé</option>
                <option value="nyekonakpoe">Nyékonakpoé</option>
                <option value="agoe">Agoè</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-xl p-6">
        <h3 className="font-semibold text-green-900 mb-2">✅ Bonnes Pratiques Inputs Mobile</h3>
        <ul className="text-sm text-green-800 space-y-2">
          <li>• <strong>Hauteur minimale</strong> : 48px (h-12) pour faciliter la saisie tactile</li>
          <li>• <strong>Labels toujours visibles</strong> : Éviter les placeholders comme seuls labels</li>
          <li>• <strong>Messages d'erreur clairs</strong> : Expliquer comment corriger l'erreur</li>
          <li>• <strong>Type d'input approprié</strong> : inputMode="numeric" pour OTP, type="tel" pour téléphone</li>
          <li>• <strong>Auto-focus logique</strong> : OTP passe automatiquement au champ suivant</li>
          <li>• <strong>Indicateur +228</strong> : Familiarité immédiate pour les utilisateurs togolais</li>
        </ul>
      </div>
    </div>
  );
}
