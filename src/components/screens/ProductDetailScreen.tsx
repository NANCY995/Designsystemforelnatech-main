import { ArrowLeft, Star, MapPin, TrendingDown, TrendingUp, Share2, Heart, ShoppingCart, Phone, MessageCircle, CheckCircle, AlertCircle } from 'lucide-react';
import { useState } from 'react';

export function ProductDetailScreen({ onBack, onNavigate }: { onBack: () => void; onNavigate: (route: any, params?: any) => void }) {
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const product = {
    id: 1,
    name: 'Riz Parfumé 50kg',
    category: 'Céréales & Grains',
    image: '🌾',
    price: 29500,
    oldPrice: 35000,
    discount: 15,
    merchant: {
      name: 'Mamadou Store',
      zone: 'Tokoin, Lomé',
      phone: '+228 90 12 34 56',
      rating: 4.8,
      reviews: 142,
      verified: true,
      orders: 248,
      responseTime: '< 2h',
    },
    stock: 85,
    minOrder: 1,
    maxOrder: 50,
    description: 'Riz parfumé de qualité premium importé de Thaïlande. Grains longs et parfumés, idéal pour la revente en détail. Sacs de 50kg certifiés.',
    features: [
      'Origine : Thaïlande',
      'Qualité : Premium A',
      'Grain : Long parfumé',
      'Conditionnement : Sac 50kg',
      'Durée conservation : 12 mois',
      'Certification : ISO 9001',
    ],
    priceHistory: {
      trend: 'down',
      change: -15,
      weekAgo: 35000,
      monthAgo: 33000,
      avgPrice: 32000,
      minPrice: 28000,
      maxPrice: 36000,
      vendors: 12,
    },
    delivery: {
      zones: ['Tokoin', 'Adidogomé', 'Agoè', 'Nyékonakpoé'],
      time: '24-48h',
      fee: 2000,
      freeFrom: 5, // 5 sacs minimum pour livraison gratuite
    },
  };

  const totalPrice = product.price * quantity;
  const deliveryFee = quantity >= product.delivery.freeFrom ? 0 : product.delivery.fee;
  const finalTotal = totalPrice + deliveryFee;

  const similarProducts = [
    { name: 'Riz parfumé 25kg', price: 15000, merchant: 'Grace Trading', image: '🌾' },
    { name: 'Riz blanc 50kg', price: 27000, merchant: 'Koffi Distrib', image: '🌾' },
  ];

  return (
    <div className="bg-gray-50 min-h-full">
      {/* Header */}
      <div className="bg-white px-6 pt-4 pb-4 border-b border-gray-200 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100"
            >
              <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-700'}`} />
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100">
              <Share2 className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </div>
      </div>

      <div className="pb-24">
        {/* Product Image */}
        <div className="bg-gradient-to-br from-amber-100 to-orange-200 h-64 flex items-center justify-center relative">
          <span className="text-8xl">{product.image}</span>
          {product.discount > 0 && (
            <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
              -{product.discount}%
            </div>
          )}
          {product.stock < 30 && (
            <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold">
              Stock bas
            </div>
          )}
        </div>

        <div className="px-6 py-4">
          {/* Price & Name */}
          <div className="bg-white rounded-2xl p-6 -mt-8 shadow-lg mb-4">
            <div className="mb-4">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <p className="text-sm text-gray-600">{product.category}</p>
            </div>

            <div className="flex items-baseline gap-3 mb-4">
              <span className="text-3xl font-bold text-[#10B981]">{product.price.toLocaleString()}</span>
              <span className="text-lg text-gray-500">FCFA</span>
              {product.oldPrice && (
                <>
                  <span className="text-lg text-gray-400 line-through">{product.oldPrice.toLocaleString()}</span>
                  <span className="text-sm bg-green-100 text-green-700 px-2 py-1 rounded-full font-semibold flex items-center gap-1">
                    <TrendingDown className="w-3 h-3" />
                    -{product.discount}%
                  </span>
                </>
              )}
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-4 pb-4 border-b border-gray-200">
              <div>
                <p className="text-xs text-gray-600 mb-1">Stock disponible</p>
                <p className="text-lg font-bold text-gray-900">{product.stock} unités</p>
              </div>
              <div className="flex-1">
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${product.stock > 60 ? 'bg-green-500' :
                      product.stock > 30 ? 'bg-yellow-500' :
                        'bg-orange-500'
                      }`}
                    style={{ width: `${product.stock}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="pt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quantité (min: {product.minOrder}, max: {product.maxOrder})
              </label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(product.minOrder, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center border-2 border-gray-300 rounded-lg text-gray-700 font-bold hover:bg-gray-50"
                >
                  -
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || product.minOrder;
                    setQuantity(Math.min(Math.max(val, product.minOrder), product.maxOrder));
                  }}
                  className="flex-1 h-10 text-center border-2 border-gray-300 rounded-lg font-bold text-lg"
                />
                <button
                  onClick={() => setQuantity(Math.min(product.maxOrder, quantity + 1))}
                  className="w-10 h-10 flex items-center justify-center border-2 border-gray-300 rounded-lg text-gray-700 font-bold hover:bg-gray-50"
                >
                  +
                </button>
              </div>
              <p className="text-xs text-gray-600 mt-2">
                Total: <span className="font-bold text-[#10B981]">{totalPrice.toLocaleString()} FCFA</span>
              </p>
            </div>
          </div>

          {/* Merchant Info */}
          <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
            <h3 className="font-semibold text-gray-900 mb-3">Vendeur</h3>
            <div className="flex items-start gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#10B981] to-[#059669] rounded-lg flex items-center justify-center text-white font-bold relative">
                {product.merchant.name.substring(0, 2).toUpperCase()}
                {product.merchant.verified && (
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white">
                    <CheckCircle className="w-3 h-3 text-white" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-semibold text-gray-900">{product.merchant.name}</h4>
                  {product.merchant.verified && (
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                      Vérifié
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
                  <MapPin className="w-3 h-3" />
                  <span>{product.merchant.zone}</span>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-gray-900">{product.merchant.rating}</span>
                    <span className="text-gray-600">({product.merchant.reviews} avis)</span>
                  </div>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-600">{product.merchant.orders} produits</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onNavigate('call', {
                  contact: {
                    name: product.merchant.name,
                    avatar: product.merchant.name.substring(0, 2).toUpperCase(),
                    phone: '+228 90 12 34 56'
                  },
                  callType: 'outgoing'
                })}
                className="flex items-center justify-center gap-2 h-10 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 active:scale-95 transition-all"
              >
                <Phone className="w-4 h-4" />
                Appeler
              </button>
              <button
                onClick={() => onNavigate('messaging', {
                  contact: {
                    name: product.merchant.name,
                    avatar: product.merchant.name.substring(0, 2).toUpperCase(),
                    phone: '+228 90 12 34 56',
                    online: true
                  }
                })}
                className="flex items-center justify-center gap-2 h-10 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 active:scale-95 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Message
              </button>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
            <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              {product.description}
            </p>
            <div className="space-y-2">
              {product.features.map((feature, index) => (
                <div key={index} className="flex items-start gap-2 text-sm text-gray-700">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Price History */}
          <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
            <h3 className="font-semibold text-gray-900 mb-3">Historique des prix</h3>
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs text-gray-600">Prix moyen (7j)</p>
                <p className="text-lg font-bold text-gray-900">{product.priceHistory.avgPrice.toLocaleString()} F</p>
              </div>
              <div className={`flex items-center gap-1 px-3 py-1 rounded-full ${product.priceHistory.trend === 'down' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                {product.priceHistory.trend === 'down' ? (
                  <TrendingDown className="w-4 h-4" />
                ) : (
                  <TrendingUp className="w-4 h-4" />
                )}
                <span className="text-sm font-semibold">
                  {product.priceHistory.change > 0 ? '+' : ''}{product.priceHistory.change}%
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="bg-gray-50 rounded-lg p-2">
                <p className="text-xs text-gray-600">Prix min</p>
                <p className="font-semibold text-green-600">{product.priceHistory.minPrice.toLocaleString()} F</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-2">
                <p className="text-xs text-gray-600">Prix max</p>
                <p className="font-semibold text-red-600">{product.priceHistory.maxPrice.toLocaleString()} F</p>
              </div>
            </div>
            <p className="text-xs text-gray-600 mt-2">
              Comparé avec {product.priceHistory.vendors} autres vendeurs
            </p>
          </div>

          {/* Delivery Info */}
          <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
            <h3 className="font-semibold text-gray-900 mb-3">Livraison</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Délai</span>
                <span className="font-medium text-gray-900">{product.delivery.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Frais</span>
                <span className="font-medium text-gray-900">
                  {deliveryFee === 0 ? (
                    <span className="text-green-600">Gratuit</span>
                  ) : (
                    `${deliveryFee.toLocaleString()} F`
                  )}
                </span>
              </div>
              {quantity < product.delivery.freeFrom && (
                <p className="text-xs text-blue-700 bg-blue-50 p-2 rounded">
                  💡 Livraison gratuite à partir de {product.delivery.freeFrom} unités
                </p>
              )}
            </div>
          </div>

          {/* Similar Products */}
          <div className="mb-4">
            <h3 className="font-semibold text-gray-900 mb-3">Produits similaires</h3>
            <div className="grid grid-cols-2 gap-3">
              {similarProducts.map((item, index) => (
                <div key={index} className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <div className="aspect-square bg-gradient-to-br from-amber-100 to-orange-200 flex items-center justify-center text-4xl">
                    {item.image}
                  </div>
                  <div className="p-3">
                    <h4 className="font-medium text-gray-900 text-sm mb-1">{item.name}</h4>
                    <p className="text-xs text-gray-600 mb-2">{item.merchant}</p>
                    <p className="text-lg font-bold text-[#10B981]">{item.price.toLocaleString()} F</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg">
        <div className="flex items-center gap-3 max-w-md mx-auto">
          <div className="flex-1">
            <p className="text-xs text-gray-600">Total à payer</p>
            <p className="text-lg font-bold text-[#10B981]">{finalTotal.toLocaleString()} FCFA</p>
          </div>
          <button
            onClick={() => onNavigate('payment', { amount: finalTotal })}
            className="flex-1 h-12 bg-[#10B981] text-white rounded-xl font-semibold hover:bg-[#059669] transition-colors flex items-center justify-center gap-2"
          >
            <ShoppingCart className="w-5 h-5" />
            Commander
          </button>
        </div>
      </div>
    </div>
  );
}
