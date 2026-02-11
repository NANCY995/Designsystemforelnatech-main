import { useState, useEffect } from 'react';
import { Home, Search, TrendingUp, ShoppingCart, User, CreditCard, Sun, Moon, ArrowLeft, FileText, Trash2, Clipboard } from 'lucide-react';
import { HomeScreen } from './components/screens/HomeScreen';
import { SearchScreen } from './components/screens/SearchScreen';
import { PricesScreen } from './components/screens/PricesScreen';
import { OrdersScreen } from './components/screens/OrdersScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';
import { CreditScreen } from './components/screens/CreditScreen';
import { OnboardingScreen } from './components/screens/OnboardingScreen';
import { WalletScreen } from './components/screens/WalletScreen';
import { SellerAnalyticsScreen } from './components/screens/SellerAnalyticsScreen';
import { ProductDetailScreen } from './components/screens/ProductDetailScreen';
import { OrderDetailScreen } from './components/screens/OrderDetailScreen';
import { PaymentScreen } from './components/screens/PaymentScreen';
import { AddProductScreen } from './components/screens/AddProductScreen';
import { CashAdvanceScreen } from './components/screens/CashAdvanceScreen';
import { ContactsScreen } from './components/screens/ContactsScreen';
import { DisputeScreen } from './components/screens/DisputeScreen';
import { NotificationsScreen } from './components/screens/NotificationsScreen';
import { WalletSendScreen } from './components/screens/WalletSendScreen';
import { WalletWithdrawScreen } from './components/screens/WalletWithdrawScreen';
import { MessagingScreen } from './components/screens/MessagingScreen';
import { CallScreen } from './components/screens/CallScreen';
import { useTheme } from './hooks/useTheme';
import { Logo } from './components/Logo';
import { ElnaAI } from './components/ElnaAI';
import { OfflineBanner } from './components/OfflineIndicator';
import { SyncManager } from './components/SyncManager';

export type RouteKey =
  | 'home' | 'search' | 'prices' | 'credit' | 'orders' | 'profile' // Tabs
  | 'wallet' | 'analytics' | 'product-detail' | 'order-detail' | 'payment' | 'add-product'
  | 'notifications' | 'cash-advance' | 'contacts' | 'dispute'
  | 'wallet-send' | 'wallet-withdraw' | 'messaging' | 'call'; // Full screens

export interface AppNavigation {
  navigate: (route: RouteKey, params?: any) => void;
  goBack: () => void;
}

export default function App() {
  const safeLS = (typeof window !== 'undefined' && window.localStorage && typeof window.localStorage.getItem === 'function')
    ? window.localStorage
    : undefined;
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(() => {
    try {
      return safeLS?.getItem('onboarding_complete') === 'true';
    } catch {
      return false;
    }
  });

  const [activeTab, setActiveTab] = useState<string>('home');
  const [currentRoute, setCurrentRoute] = useState<{ key: RouteKey; label?: string; params?: any }>({ key: 'home' });
  const [cartCount, setCartCount] = useState(3);
  const { theme, toggle } = useTheme();
  const [logs, setLogs] = useState<Array<{ ts: number; message: string }>>([]);
  const [logsOpen, setLogsOpen] = useState(false);

  useEffect(() => {
    if (['home', 'search', 'prices', 'credit', 'orders', 'profile'].includes(currentRoute.key)) {
      setActiveTab(currentRoute.key);
    }
  }, [currentRoute]);

  const handleOnboardingComplete = () => {
    try {
      safeLS?.setItem('onboarding_complete', 'true');
    } catch { }
    setHasCompletedOnboarding(true);
  };

  const navigate = (key: RouteKey, params?: any) => {
    const labels: Record<string, string> = {
      'wallet': 'Mon Wallet',
      'analytics': 'Espace Vendeur',
      'product-detail': 'Détails Produit',
      'order-detail': 'Suivi de Commande',
      'payment': 'Paiement',
      'add-product': 'Nouveau Produit',
      'notifications': 'Notifications',
      'cash-advance': 'Avance de Trésorerie',
      'contacts': 'Mes Contacts',
      'dispute': 'Gérer un Litige',
      'wallet-send': 'Transfert d\'argent',
      'wallet-withdraw': 'Retrait Mobile Money',
      'messaging': 'Messages',
      'call': 'Appel en cours'
    };
    setCurrentRoute({ key, label: labels[key], params });
  };

  const goBack = () => {
    const routes = currentRoute.key;
    if (['wallet', 'analytics', 'add-product', 'notifications'].includes(routes)) {
      navigate('home');
    } else if (['cash-advance'].includes(routes)) {
      navigate('credit');
    } else if (['contacts', 'wallet-send', 'wallet-withdraw'].includes(routes)) {
      navigate('wallet');
    } else if (['messaging'].includes(routes)) {
      navigate('search'); // Go back to product search after messaging
    } else if (['call'].includes(routes)) {
      navigate('messaging'); // Go back to messaging after call
    } else if (['dispute', 'order-detail', 'payment'].includes(routes)) {
      navigate('orders');
    } else if (routes === 'product-detail') {
      navigate('search');
    } else {
      navigate('home');
    }
  };

  if (!hasCompletedOnboarding) {
    return <OnboardingScreen onComplete={handleOnboardingComplete} />;
  }

  const isFullScreen = !['home', 'search', 'prices', 'credit', 'orders', 'profile'].includes(currentRoute.key);

  const renderScreen = () => {
    if (isFullScreen) {
      const params = currentRoute.params || {};
      switch (currentRoute.key) {
        case 'wallet': return <WalletScreen onBack={goBack} onNavigate={navigate} />;
        case 'analytics': return <SellerAnalyticsScreen onBack={goBack} />;
        case 'product-detail': return <ProductDetailScreen onBack={goBack} onNavigate={navigate} />;
        case 'order-detail': return <OrderDetailScreen onBack={goBack} orderId={params.orderId || 'TG-2451'} />;
        case 'payment': return <PaymentScreen onBack={goBack} onSuccess={() => navigate('orders')} amount={params.amount || 29500} />;
        case 'add-product': return <AddProductScreen onBack={goBack} />;
        case 'notifications': return <NotificationsScreen onBack={goBack} onNavigate={navigate} />;
        case 'cash-advance': return <CashAdvanceScreen onBack={goBack} />;
        case 'contacts': return <ContactsScreen onBack={goBack} />;
        case 'dispute': return <DisputeScreen onBack={goBack} orderId={params.orderId || 'TG-2451'} />;
        case 'wallet-send': return <WalletSendScreen onBack={goBack} />;
        case 'wallet-withdraw': return <WalletWithdrawScreen onBack={goBack} />;
        case 'messaging': return <MessagingScreen onBack={goBack} onCall={() => navigate('call', params)} contact={params?.contact} />;
        case 'call': return <CallScreen onEnd={goBack} contact={params?.contact} callType={params?.callType} />;
        default: return null;
      }
    }

    switch (activeTab) {
      case 'home': return <HomeScreen onNavigate={navigate} />;
      case 'search': return <SearchScreen onNavigate={navigate} />;
      case 'prices': return <PricesScreen />;
      case 'credit': return <CreditScreen onNavigate={navigate} />;
      case 'orders': return <OrdersScreen onNavigate={navigate} />;
      case 'profile': return <ProfileScreen onNavigate={navigate} />;
      default: return <HomeScreen onNavigate={navigate} />;
    }
  };

  const tabs = [
    { id: 'home', icon: Home, label: 'Accueil' },
    { id: 'search', icon: Search, label: 'Recherche' },
    { id: 'prices', icon: TrendingUp, label: 'Prix' },
    { id: 'credit', icon: CreditCard, label: 'Crédit' },
    { id: 'orders', icon: ShoppingCart, label: 'Commandes', badge: cartCount },
    { id: 'profile', icon: User, label: 'Profil' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <style>{`
        .dark .dark\\:bg-gray-800 { background-color: #1f2937 !important; }
        .dark .dark\\:bg-gray-900 { background-color: #111827 !important; }
        .dark .dark\\:bg-gray-700 { background-color: #374151 !important; }
        .dark .dark\\:border-gray-700 { border-color: #374151 !important; }
        .dark .dark\\:text-white { color: #ffffff !important; }
        .dark .dark\\:text-gray-100 { color: #f3f4f6 !important; }
        .dark .dark\\:text-gray-200 { color: #e5e7eb !important; }
        .dark .dark\\:text-gray-300 { color: #d1d5db !important; }
        .dark .dark\\:text-gray-400 { color: #9ca3af !important; }
      `}</style>
      <div className="flex flex-col min-h-screen">
        <OfflineBanner />
        <SyncManager />

        <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-700 sticky top-0 z-40 transition-colors duration-200">
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {isFullScreen && (
                <button
                  onClick={goBack}
                  className="p-2 -ml-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors text-gray-600 dark:text-gray-400"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              )}
              <div className="flex items-center gap-2">
                {!isFullScreen && <Logo className="w-8 h-8 text-[#10B981]" />}
                <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#10B981] to-[#3B82F6] truncate">
                  {isFullScreen ? currentRoute.label : 'Elna Tech'}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={toggle}
                className="p-2 rounded-xl bg-gray-50 dark:bg-gray-700/50 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all border border-gray-100 dark:border-gray-600"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <div className="w-8 h-8 bg-[#10B981] rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-[#10B981]/20">
                M
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8 pb-32 animate-fade-in">
            {renderScreen()}
          </div>
        </main>

        <nav className="fixed bottom-0 left-0 right-0 border-t border-gray-200 dark:border-gray-700 bg-white/95 dark:bg-gray-800/95 backdrop-blur-lg shadow-[0_-4px_12px_rgba(0,0,0,0.05)] z-40 safe-area-bottom">
          <div className="max-w-2xl mx-auto flex items-center justify-between px-2 h-16">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => navigate(tab.id as RouteKey)}
                  className={`flex-1 flex flex-col items-center justify-center gap-1 transition-all duration-200 relative py-1 ${isActive ? 'text-[#10B981]' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                    }`}
                >
                  <div className={`relative p-1.5 rounded-xl transition-colors ${isActive ? 'bg-[#10B981]/10' : ''}`}>
                    <Icon className={`w-5 h-5 ${isActive ? 'fill-current' : ''}`} strokeWidth={isActive ? 2.5 : 2} />
                    {typeof tab.badge === 'number' && tab.badge > 0 && (
                      <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white dark:ring-gray-800">
                        {tab.badge}
                      </span>
                    )}
                  </div>
                  <span className={`text-[10px] font-bold transition-colors ${isActive ? 'text-[#10B981]' : 'text-gray-500 dark:text-gray-400'}`}>
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
        <ElnaAI />
      </div>
    </div>
  );
}
