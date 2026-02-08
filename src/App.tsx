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
import SideNav from './components/Navigation/SideNav';
import { useTheme } from './hooks/useTheme';
import { Logo } from './components/Logo';
import { ElnaAI } from './components/ElnaAI';
import { OfflineBanner } from './components/OfflineIndicator';
import { SyncManager } from './components/SyncManager';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from './components/ui/dialog';

export type RouteKey =
  | 'home' | 'search' | 'prices' | 'credit' | 'orders' | 'profile' // Tabs
  | 'wallet' | 'analytics' | 'product-detail' | 'order-detail' | 'payment' | 'add-product'; // Full screens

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
  const [currentRoute, setCurrentRoute] = useState<{ key: RouteKey; params?: any }>({ key: 'home' });
  const [cartCount, setCartCount] = useState(3);
  const { theme, toggle } = useTheme();
  const [logs, setLogs] = useState<Array<{ ts: number; message: string }>>([]);
  const [logsOpen, setLogsOpen] = useState(false);

  useEffect(() => {
    // Sync activeTab with currentRoute if it matches a tab
    if (['home', 'search', 'prices', 'credit', 'orders', 'profile'].includes(currentRoute.key)) {
      setActiveTab(currentRoute.key);
    }
  }, [currentRoute]);
  useEffect(() => {
    try {
      const list = JSON.parse(localStorage.getItem('elna_events') || '[]');
      setLogs(list.slice(-50).reverse());
    } catch {
      setLogs([]);
    }
  }, [logsOpen]);

  const handleOnboardingComplete = () => {
    try {
      safeLS?.setItem('onboarding_complete', 'true');
    } catch {}
    setHasCompletedOnboarding(true);
  };

  const navigate = (key: RouteKey, params?: any) => {
    setCurrentRoute({ key, params });
  };

  const goBack = () => {
    // Default fallback to home if history is empty (simple version)
    // Ideally we would maintain a history stack, but for this MVP:
    if (['wallet', 'analytics', 'add-product'].includes(currentRoute.key)) {
      navigate('profile');
    } else if (currentRoute.key === 'product-detail') {
      navigate('search'); // or home/prices depending on where we came from
    } else if (currentRoute.key === 'order-detail' || currentRoute.key === 'payment') {
      navigate('orders');
    } else {
      navigate('home');
    }
  };

  const navProps: AppNavigation = { navigate, goBack };

  // If onboarding not done
  if (!hasCompletedOnboarding) {
    return <OnboardingScreen onComplete={handleOnboardingComplete} />;
  }

  // Render Full Screen Views (overlaying the main layout)
  const isFullScreen = !['home', 'search', 'prices', 'credit', 'orders', 'profile'].includes(currentRoute.key);

  if (isFullScreen) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center">
        <div className="w-full max-w-lg bg-gray-50 min-h-screen shadow-2xl flex flex-col">
          <div className="bg-white border-b border-gray-200 p-4 sticky top-0 z-10 flex items-center gap-3">
            <button onClick={goBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <ArrowLeft className="w-6 h-6 text-gray-700" />
            </button>
            <h1 className="text-lg font-semibold text-gray-900 capitalize flex-1">
              {currentRoute.key === 'add-product' ? 'Ajouter un produit' :
                currentRoute.key === 'product-detail' ? 'Détails produit' :
                  currentRoute.key === 'order-detail' ? 'Détails commande' :
                    currentRoute.key.replace('-', ' ')}
            </h1>
          </div>
          <div className="flex-1 overflow-auto bg-gray-50 scrollbar-hide animate-fade-in">
            {currentRoute.key === 'wallet' && <WalletScreen onBack={goBack} />}
            {currentRoute.key === 'analytics' && <SellerAnalyticsScreen onBack={goBack} />}
            {currentRoute.key === 'product-detail' && <ProductDetailScreen onBack={goBack} onNavigate={navigate} {...currentRoute.params} />}
            {currentRoute.key === 'order-detail' && <OrderDetailScreen onBack={goBack} {...currentRoute.params} />}
            {currentRoute.key === 'payment' && <PaymentScreen onBack={goBack} onSuccess={() => navigate('orders')} {...currentRoute.params} />}
            {currentRoute.key === 'add-product' && <AddProductScreen onBack={goBack} />}
          </div>
        </div>
      </div>
    );
  }

  // Render Tab Views
  const renderTabScreen = () => {
    switch (activeTab) {
      case 'home': return <HomeScreen onNavigate={navigate} />;
      case 'search': return <SearchScreen onNavigate={navigate} />;
      case 'prices': return <PricesScreen />;
      case 'credit': return <CreditScreen />;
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
    <div className="min-h-screen bg-gray-50 transition-colors duration-200 dark:bg-gray-900">
      <OfflineBanner />
      <SyncManager />
      <header className="bg-white border-b border-gray-200 shadow-sm dark:bg-gray-800 dark:border-gray-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo className="w-8 h-8" />
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#10B981] to-[#3B82F6]">Elna Tech</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="p-2 rounded-md bg-gray-100 dark:bg-gray-700 focus:outline-none hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors relative overflow-hidden"
            >
              <div className="relative w-5 h-5">
                <Sun className={`w-5 h-5 text-yellow-500 absolute top-0 left-0 transition-all duration-500 transform ${theme === 'dark' ? 'rotate-0 opacity-100 scale-100' : 'rotate-90 opacity-0 scale-50'}`} />
                <Moon className={`w-5 h-5 text-gray-600 absolute top-0 left-0 transition-all duration-500 transform ${theme === 'dark' ? '-rotate-90 opacity-0 scale-50' : 'rotate-0 opacity-100 scale-100'}`} />
              </div>
            </button>
            <Dialog open={logsOpen} onOpenChange={setLogsOpen}>
              <DialogTrigger asChild>
                <button
                  aria-label="Voir les logs"
                  className="p-2 rounded-md bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  <FileText className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                </button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Journal des événements</DialogTitle>
                </DialogHeader>
                <div className="max-h-[50vh] overflow-auto space-y-2">
                  {logs.length === 0 && (
                    <div className="text-sm text-gray-500">Aucun événement pour l’instant.</div>
                  )}
                  {logs.map((e, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-gray-50 dark:bg-gray-800/50 rounded-md p-2">
                      <span className="text-xs text-gray-500">{new Date(e.ts).toLocaleString()}</span>
                      <span className="text-sm text-gray-900 dark:text-gray-100">{e.message}</span>
                    </div>
                  ))}
                </div>
                <DialogFooter>
                  <div className="flex items-center justify-end gap-2 w-full">
                    <button
                      onClick={() => {
                        try {
                          const list = JSON.parse(localStorage.getItem('elna_events') || '[]');
                          const text = list.map((x: any) => `${new Date(x.ts).toISOString()} - ${x.message}`).join('\n');
                          navigator.clipboard.writeText(text);
                        } catch {}
                      }}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-100"
                    >
                      <Clipboard className="w-4 h-4" />
                      Copier
                    </button>
                    <button
                      onClick={() => {
                        try {
                          localStorage.setItem('elna_events', '[]');
                          setLogs([]);
                        } catch {}
                      }}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-red-600 hover:bg-red-700 text-white"
                    >
                      <Trash2 className="w-4 h-4" />
                      Effacer
                    </button>
                  </div>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto">
        <main className="p-4 w-full pb-24 animate-fade-in">{renderTabScreen()}</main>
      </div>

      <nav className="fixed bottom-0 left-0 right-0 border-t border-gray-200 bg-white/90 backdrop-blur-lg shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-50 safe-area-bottom">
        <div className="grid grid-cols-6 h-16 max-w-lg mx-auto md:max-w-4xl">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => navigate(tab.id as RouteKey)}
                className={`flex flex-col items-center justify-center gap-1 active:scale-90 transition-all duration-200 relative ${isActive ? 'text-[#10B981]' : 'text-gray-500 hover:text-gray-700'
                  }`}
              >
                {isActive && (
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-[#10B981] rounded-b-full shadow-[0_2px_8px_rgba(16,185,129,0.4)]" />
                )}
                <div className={`relative p-1.5 rounded-xl transition-colors ${isActive ? 'bg-[#10B981]/10' : ''}`}>
                  <Icon className={`w-5 h-5 ${isActive ? 'fill-current' : ''}`} strokeWidth={isActive ? 2.5 : 2} />
                  {typeof tab.badge === 'number' && tab.badge > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white">
                      {tab.badge}
                    </span>
                  )}
                </div>
                <span className={`text-[10px] font-medium transition-colors ${isActive ? 'text-[#10B981]' : 'text-gray-500'}`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
      <ElnaAI />
    </div>
  );
}
