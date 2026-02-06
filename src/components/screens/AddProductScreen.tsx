import { ArrowLeft, Camera, X, Plus } from 'lucide-react';
import { useState } from 'react';

export function AddProductScreen({ onBack }: { onBack: () => void }) {
  const [step, setStep] = useState(1);
  const [photos, setPhotos] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    oldPrice: '',
    stock: '',
    minOrder: '1',
    maxOrder: '',
    description: '',
    features: [''],
    deliveryTime: '24-48h',
    deliveryFee: '2000',
  });

  const categories = [
    'Céréales & Grains',
    'Huiles & Graisses',
    'Sucre & Édulcorants',
    'Construction - Ciment',
    'Construction - Fer',
    'Construction - Bois',
    'Boissons',
    'Épices & Condiments',
    'Autre',
  ];

  const addFeature = () => {
    setFormData({
      ...formData,
      features: [...formData.features, ''],
    });
  };

  const updateFeature = (index: number, value: string) => {
    const newFeatures = [...formData.features];
    newFeatures[index] = value;
    setFormData({ ...formData, features: newFeatures });
  };

  const removeFeature = (index: number) => {
    const newFeatures = formData.features.filter((_, i) => i !== index);
    setFormData({ ...formData, features: newFeatures });
  };

  const handleSubmit = () => {
    // Validation et soumission
    alert('Produit ajouté avec succès !');
    onBack();
  };

  const progress = (step / 3) * 100;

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
            <h1 className="font-semibold text-gray-900">Ajouter un produit</h1>
            <p className="text-xs text-gray-600">Étape {step} sur 3</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-[#10B981] rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="px-6 py-6 pb-24">
        {/* Step 1: Basic Info */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <p className="text-sm text-blue-900">
                💡 <strong>Conseil :</strong> Plus votre fiche produit est complète, plus vous vendrez facilement !
              </p>
            </div>

            {/* Product Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom du produit *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ex: Riz parfumé 50kg"
                className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Catégorie *
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
              >
                <option value="">Sélectionner une catégorie</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Price */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Prix de vente (FCFA) *
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={formData.price}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '');
                    setFormData({ ...formData, price: value });
                  }}
                  placeholder="Ex: 29500"
                  className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ancien prix (optionnel)
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={formData.oldPrice}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '');
                    setFormData({ ...formData, oldPrice: value });
                  }}
                  placeholder="Ex: 35000"
                  className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                />
              </div>
            </div>

            {formData.price && formData.oldPrice && parseInt(formData.oldPrice) > parseInt(formData.price) && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <p className="text-sm text-green-900">
                  ✓ Réduction de {Math.round((1 - parseInt(formData.price) / parseInt(formData.oldPrice)) * 100)}% visible pour les acheteurs
                </p>
              </div>
            )}

            {/* Stock */}
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Stock *
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={formData.stock}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '');
                    setFormData({ ...formData, stock: value });
                  }}
                  placeholder="85"
                  className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Min.
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={formData.minOrder}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '');
                    setFormData({ ...formData, minOrder: value });
                  }}
                  placeholder="1"
                  className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max.
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={formData.maxOrder}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '');
                    setFormData({ ...formData, maxOrder: value });
                  }}
                  placeholder="50"
                  className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Description & Features */}
        {step === 2 && (
          <div className="space-y-6">
            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description détaillée *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Décrivez votre produit en détail : origine, qualité, conditionnement..."
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent resize-none"
              />
              <p className="text-xs text-gray-500 mt-1">
                {formData.description.length}/500 caractères
              </p>
            </div>

            {/* Features */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Caractéristiques
                </label>
                <button
                  onClick={addFeature}
                  className="text-sm text-[#10B981] font-medium flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" />
                  Ajouter
                </button>
              </div>
              <div className="space-y-2">
                {formData.features.map((feature, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      value={feature}
                      onChange={(e) => updateFeature(index, e.target.value)}
                      placeholder="Ex: Origine : Thaïlande"
                      className="flex-1 h-10 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent text-sm"
                    />
                    {formData.features.length > 1 && (
                      <button
                        onClick={() => removeFeature(index)}
                        className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Délai livraison
                </label>
                <select
                  value={formData.deliveryTime}
                  onChange={(e) => setFormData({ ...formData, deliveryTime: e.target.value })}
                  className="w-full h-10 px-3 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="24h">24 heures</option>
                  <option value="24-48h">24-48 heures</option>
                  <option value="48-72h">48-72 heures</option>
                  <option value="3-5j">3-5 jours</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Frais livraison (FCFA)
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={formData.deliveryFee}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '');
                    setFormData({ ...formData, deliveryFee: value });
                  }}
                  placeholder="2000"
                  className="w-full h-10 px-3 border border-gray-300 rounded-lg text-sm"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Photos */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
              <p className="text-sm text-yellow-900">
                📸 <strong>Astuce :</strong> Les produits avec photos se vendent 3x plus vite !
              </p>
            </div>

            {/* Photo Grid */}
            <div className="grid grid-cols-3 gap-3">
              {photos.map((photo, index) => (
                <div key={index} className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
                  <img src={photo} alt="" className="w-full h-full object-cover" />
                  <button
                    onClick={() => setPhotos(photos.filter((_, i) => i !== index))}
                    className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  {index === 0 && (
                    <div className="absolute bottom-1 left-1 right-1 bg-black/60 text-white text-xs px-2 py-1 rounded text-center">
                      Photo principale
                    </div>
                  )}
                </div>
              ))}

              {/* Add Photo Button */}
              {photos.length < 6 && (
                <button className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center gap-2 text-gray-600 hover:border-[#10B981] hover:text-[#10B981] transition-colors">
                  <Camera className="w-6 h-6" />
                  <span className="text-xs">Ajouter</span>
                </button>
              )}
            </div>

            <p className="text-xs text-gray-500 text-center">
              {photos.length}/6 photos • Format: JPG, PNG • Max: 5 MB par photo
            </p>

            {/* Preview */}
            {formData.name && formData.price && (
              <div className="bg-white rounded-xl shadow-sm p-4">
                <h3 className="font-semibold text-gray-900 mb-3">Aperçu</h3>
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <div className="aspect-square bg-gradient-to-br from-amber-100 to-orange-200 flex items-center justify-center">
                    {photos.length > 0 ? (
                      <img src={photos[0]} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <Camera className="w-12 h-12 text-gray-400" />
                    )}
                  </div>
                  <div className="p-3">
                    <h4 className="font-semibold text-gray-900 mb-1">{formData.name}</h4>
                    <p className="text-xs text-gray-600 mb-2">{formData.category}</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-bold text-[#10B981]">
                        {parseInt(formData.price).toLocaleString()}
                      </span>
                      <span className="text-sm text-gray-500">FCFA</span>
                      {formData.oldPrice && (
                        <span className="text-sm text-gray-400 line-through">
                          {parseInt(formData.oldPrice).toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg">
        <div className="flex gap-3 max-w-md mx-auto">
          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              className="flex-1 h-12 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50"
            >
              Retour
            </button>
          )}
          {step < 3 ? (
            <button
              onClick={() => setStep(step + 1)}
              disabled={
                (step === 1 && (!formData.name || !formData.category || !formData.price || !formData.stock)) ||
                (step === 2 && !formData.description)
              }
              className="flex-1 h-12 bg-[#10B981] text-white rounded-xl font-semibold hover:bg-[#059669] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continuer
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex-1 h-12 bg-[#10B981] text-white rounded-xl font-semibold hover:bg-[#059669] transition-colors"
            >
              Publier le produit
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
