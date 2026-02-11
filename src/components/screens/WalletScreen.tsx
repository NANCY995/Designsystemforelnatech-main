import { ArrowLeft, ArrowUpRight, ArrowDownLeft, Plus, Send, RefreshCw, Eye, EyeOff, QrCode, X, Camera } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';

// Default data (fallback)
const DEFAULT_WALLET_DATA = {
  balance: 2450000,
  pendingIn: 125000,
  pendingOut: 85000,
  totalIn: 5670000,
  totalOut: 3220000,
};

const DEFAULT_TRANSACTIONS = [
  {
    id: 1,
    type: 'in',
    title: 'Paiement reçu',
    description: 'Commande #TG-2390 - Boutique Kofi',
    amount: 210000,
    date: '20 Jan 2026',
    time: '15:30',
    status: 'completed',
    method: 'escrow',
  },
  {
    id: 2,
    type: 'out',
    title: 'Achat produit',
    description: 'Commande #TG-2451 - Mamadou Store',
    amount: -187250,
    date: '24 Jan 2026',
    time: '14:32',
    status: 'escrow_held',
    method: 'wallet',
  },
  {
    id: 3,
    type: 'in',
    title: 'Recharge Flooz',
    description: 'Depuis +228 90 12 34 56',
    amount: 500000,
    date: '18 Jan 2026',
    time: '10:15',
    status: 'completed',
    method: 'flooz',
  },
  {
    id: 4,
    type: 'out',
    title: 'Avance de trésorerie',
    description: 'Demande #ADV-001',
    amount: -150000,
    date: '15 Jan 2026',
    time: '09:00',
    status: 'pending',
    method: 'cash_advance',
  },
  {
    id: 5,
    type: 'in',
    title: 'Remboursement',
    description: 'Litige #TG-2301 résolu',
    amount: 144000,
    date: '12 Jan 2026',
    time: '16:20',
    status: 'completed',
    method: 'refund',
  },
  {
    id: 6,
    type: 'out',
    title: 'Frais escrow',
    description: 'Commission transaction (1%)',
    amount: -1850,
    date: '24 Jan 2026',
    time: '14:32',
    status: 'completed',
    method: 'fee',
  },
];

export function WalletScreen({ onBack, onNavigate }: { onBack: () => void; onNavigate: (route: any, params?: any) => void }) {
  const isOnline = useOnlineStatus();
  const [showBalance, setShowBalance] = useState(true);
  const [activeTab, setActiveTab] = useState<'all' | 'in' | 'out'>('all');
  const [showScanner, setShowScanner] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Persistent State
  const [walletData, setWalletData] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('walletData');
      return saved ? JSON.parse(saved) : DEFAULT_WALLET_DATA;
    }
    return DEFAULT_WALLET_DATA;
  });

  const [transactions, setTransactions] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('walletTransactions');
      return saved ? JSON.parse(saved) : DEFAULT_TRANSACTIONS;
    }
    return DEFAULT_TRANSACTIONS;
  });

  // Simulate Data Fetching & Caching
  useEffect(() => {
    if (isOnline) {
      setIsLoading(true);
      // Simulate API call
      const timer = setTimeout(() => {
        // Here we would fetch real data. For demo, we just use defaults or slightly randomized data if we wanted.
        // We'll stick to defaults to keep it stable, but we "refresh" the cache.
        localStorage.setItem('walletData', JSON.stringify(DEFAULT_WALLET_DATA));
        localStorage.setItem('walletTransactions', JSON.stringify(DEFAULT_TRANSACTIONS));

        // Update state (in a real app, this would be the new data from API)
        setWalletData(DEFAULT_WALLET_DATA);
        setTransactions(DEFAULT_TRANSACTIONS);

        setIsLoading(false);
      }, 1500); // 1.5s simulated network delay

      return () => clearTimeout(timer);
    }
  }, [isOnline]);

  const filteredTransactions = transactions.filter((t: any) => {
    if (activeTab === 'all') return true;
    return activeTab === 'in' ? t.type === 'in' : t.type === 'out';
  });

  const getStatusBadge = (status: string) => {
    const badges: Record<string, { bg: string; text: string; label: string }> = {
      completed: { bg: 'bg-green-100', text: 'text-green-700', label: 'Complété' },
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'En attente' },
      escrow_held: { bg: 'bg-purple-100', text: 'text-purple-700', label: 'En séquestre' },
    };
    return badges[status] || badges.pending;
  };

  const getMethodIcon = (method: string) => {
    const icons: Record<string, string> = {
      flooz: '💚',
      tmoney: '🧡',
      wallet: '💰',
      escrow: '🔒',
      cash_advance: '💸',
      refund: '↩️',
      fee: '📊',
    };
    return icons[method] || '💳';
  };

  return (
    <div className="bg-gray-50 min-h-full pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#10B981] to-[#059669] px-6 pt-4 pb-8 rounded-b-3xl transition-all duration-500">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/20 active:scale-95 transition-transform"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="font-semibold text-white flex items-center gap-2">
            Mon Wallet
            {isLoading && <RefreshCw className="w-3 h-3 text-white animate-spin" />}
          </h1>
          <div className="flex gap-2">
            <button
              onClick={() => setShowScanner(true)}
              className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/20 active:scale-95 transition-transform"
            >
              <QrCode className="w-5 h-5 text-white" />
            </button>
            <button
              onClick={() => setShowBalance(!showBalance)}
              className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/20 active:scale-95 transition-transform"
            >
              {showBalance ? <Eye className="w-5 h-5 text-white" /> : <EyeOff className="w-5 h-5 text-white" />}
            </button>
          </div>
        </div>

        {/* Balance Card */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 relative overflow-hidden">
          {/* Shine effect */}
          <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-white/5 rounded-full blur-3xl" />

          <p className="text-white/80 text-sm mb-2">Solde disponible</p>
          <div className="flex items-baseline gap-2 mb-4">
            {showBalance ? (
              <>
                <span className="text-4xl font-bold text-white tracking-tight">
                  {walletData.balance.toLocaleString()}
                </span>
                <span className="text-lg text-white/90">FCFA</span>
              </>
            ) : (
              <span className="text-4xl font-bold text-white">••••••</span>
            )}
          </div>

          {/* Pending */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/10 rounded-lg p-2">
              <p className="text-white/70 text-xs mb-1">En attente (entrées)</p>
              <p className="text-white font-semibold">
                {showBalance ? `+${walletData.pendingIn.toLocaleString()} F` : '••••'}
              </p>
            </div>
            <div className="bg-white/10 rounded-lg p-2">
              <p className="text-white/70 text-xs mb-1">Bloqué (escrow)</p>
              <p className="text-white font-semibold">
                {showBalance ? `${walletData.pendingOut.toLocaleString()} F` : '••••'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 -mt-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Quick Actions */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-4 flex flex-col justify-center">
            <div className="grid grid-cols-4 gap-3">
              {[
                { label: 'Recharger', icon: <Plus className="w-6 h-6 text-blue-600 dark:text-blue-400" />, bg: 'bg-blue-100 dark:bg-blue-900/30', route: 'payment', params: { mode: 'topup' } },
                { label: 'Envoyer', icon: <Send className="w-6 h-6 text-green-600 dark:text-green-400" />, bg: 'bg-green-100 dark:bg-green-900/30', route: 'wallet-send', params: {} },
                { label: 'Retirer', icon: <ArrowDownLeft className="w-6 h-6 text-purple-600 dark:text-purple-400" />, bg: 'bg-purple-100 dark:bg-purple-900/30', route: 'wallet-withdraw', params: {} },
                { label: 'Historique', icon: <RefreshCw className="w-6 h-6 text-orange-600 dark:text-orange-400" />, bg: 'bg-orange-100 dark:bg-orange-900/30', route: 'wallet-history', params: {} },
              ].map((action, idx) => (
                <button
                  key={idx}
                  onClick={() => onNavigate(action.route as any, action.params)}
                  className="group flex flex-col items-center gap-2 transition-transform hover:scale-105 active:scale-95"
                >
                  <div className={`w-12 h-12 ${action.bg} group-hover:opacity-80 rounded-xl flex items-center justify-center transition-colors`}>
                    {action.icon}
                  </div>
                  <span className="text-xs text-gray-700 dark:text-gray-300 font-medium">{action.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Mini Stats Card for Desktop */}
          <div className="hidden lg:flex flex-col gap-3">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 flex-1 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-2">
                <ArrowDownLeft className="w-5 h-5 text-green-600" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Total reçu</span>
              </div>
              <p className="text-xl font-bold text-green-600 dark:text-green-400">
                {walletData.totalIn.toLocaleString()} F
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 flex-1 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-2">
                <ArrowUpRight className="w-5 h-5 text-red-600" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Total dépensé</span>
              </div>
              <p className="text-xl font-bold text-red-600 dark:text-red-400">
                {walletData.totalOut.toLocaleString()} F
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {/* Transactions */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900 dark:text-white">Transactions</h3>
                <button className="text-sm text-[#10B981] font-medium">Filtrer</button>
              </div>

              {/* Tabs */}
              <div className="flex gap-2 mb-4">
                {(['all', 'in', 'out'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${activeTab === tab
                      ? 'bg-[#10B981] text-white shadow-md shadow-[#10B981]/20'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-400 border border-gray-200 dark:border-gray-700'
                      }`}
                  >
                    {tab === 'all' ? 'Toutes' : tab === 'in' ? 'Entrées' : 'Sorties'}
                  </button>
                ))}
              </div>

              {/* Transaction List */}
              <div className="space-y-3 pb-6">
                {filteredTransactions.map((transaction: any) => {
                  const status = getStatusBadge(transaction.status);
                  const icon = getMethodIcon(transaction.method);

                  return (
                    <div key={transaction.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 hover:shadow-md transition-shadow active:scale-[0.99] transition-transform duration-200">
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl shrink-0 ${transaction.type === 'in' ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'
                          }`}>
                          {icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-1">
                            <h4 className="font-semibold text-gray-900 dark:text-white text-sm truncate mr-2">
                              {transaction.title}
                            </h4>
                            <span className={`text-sm font-bold shrink-0 ${transaction.amount > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                              }`}>
                              {transaction.amount > 0 ? '+' : ''}{transaction.amount.toLocaleString()} F
                            </span>
                          </div>
                          <p className="text-xs text-gray-600 dark:text-gray-400 mb-2 truncate">{transaction.description}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500 dark:text-gray-500">
                              {transaction.date} • {transaction.time}
                            </span>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${status.bg} ${status.text} dark:opacity-80`}>
                              {status.label}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:block hidden">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 sticky top-24">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Conseil Elna</h3>
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/30 rounded-xl p-4 mb-4">
                <p className="text-sm text-blue-800 dark:text-blue-300 leading-relaxed">
                  Utilisez le <strong>paiement escrow</strong> pour sécuriser vos transactions avec de nouveaux fournisseurs.
                </p>
              </div>
              <button className="w-full py-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-xl text-sm font-bold transition-colors">
                En savoir plus
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Scanner Modal Overlay */}
      {showScanner && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col animate-in fade-in duration-300">
          <div className="p-4 flex justify-between items-center z-10">
            <button
              onClick={() => setShowScanner(false)}
              className="w-10 h-10 rounded-full bg-black/50 flex items-center justify-center text-white backdrop-blur-md"
            >
              <X className="w-6 h-6" />
            </button>
            <span className="text-white font-medium">Scanner un code</span>
            <div className="w-10" />
          </div>

          <div className="flex-1 relative flex items-center justify-center overflow-hidden">
            {/* Camera simulation background */}
            <div className="absolute inset-0 bg-gray-900">
              <div className="w-full h-full opacity-30 animate-pulse bg-gradient-to-b from-transparent via-gray-800 to-transparent" />
            </div>

            {/* Scan Frame */}
            <div className="relative w-64 h-64 border-2 border-white/50 rounded-3xl z-10">
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-[#10B981] -mt-1 -ml-1 rounded-tl-xl" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[#10B981] -mt-1 -mr-1 rounded-tr-xl" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[#10B981] -mb-1 -ml-1 rounded-bl-xl" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-[#10B981] -mb-1 -mr-1 rounded-br-xl" />

              {/* Scan Line Animation */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#10B981] shadow-[0_0_20px_#10B981] animate-[scan_2s_linear_infinite]" />
            </div>

            <div className="absolute bottom-20 text-white/80 text-sm text-center px-8">
              Placez le QR Code dans le cadre pour payer un marchand
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
