import { ArrowLeft, Wallet, Phone, Shield, CheckCircle, WifiOff, Download } from 'lucide-react';
import { useState } from 'react';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import { useSyncQueue } from '../../hooks/useSyncQueue';
import { TransactionReceipt, ReceiptData } from '../TransactionReceipt';

export function WalletWithdrawScreen({ onBack }: { onBack: () => void }) {
    const isOnline = useOnlineStatus();
    const { addToQueue } = useSyncQueue();
    const [step, setStep] = useState<'details' | 'processing' | 'success'>('details');
    const [selectedMethod, setSelectedMethod] = useState<'flooz' | 'tmoney' | null>(null);
    const [amount, setAmount] = useState('');
    const [phone, setPhone] = useState('90 12 34 56'); // Pre-filled from profile ideally
    const [showReceipt, setShowReceipt] = useState(false);
    const [receiptData, setReceiptData] = useState<ReceiptData | null>(null);

    const walletBalance = 2450000;

    const handleWithdraw = () => {
        setStep('processing');

        setTimeout(() => {
            const reference = `WITHDRAW-${Date.now()}`;

            // Add to sync queue
            addToQueue({
                type: 'PAYMENT_RECEIPT',
                data: {
                    type: 'withdraw',
                    reference,
                    amount: parseFloat(amount),
                    method: selectedMethod,
                    phone: phone
                },
            });

            setReceiptData({
                reference,
                type: 'withdraw',
                amount: parseFloat(amount),
                date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
                time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
                method: selectedMethod === 'tmoney' ? 'T-Money' : 'Flooz',
                recipient: phone,
                status: 'completed'
            });

            setStep('success');
        }, 2500);
    };

    if (step === 'success') {
        return (
            <div className="bg-white min-h-full flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-500">
                <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="w-12 h-12 text-[#FF6B00]" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Demande envoyée !</h2>
                <p className="text-gray-600 mb-8">
                    Votre demande de retrait de <span className="font-bold text-gray-900">{parseFloat(amount).toLocaleString()} F</span> via {selectedMethod === 'tmoney' ? 'T-Money' : 'Flooz'} est en cours de traitement par le réseau.
                </p>
                <div className="w-full space-y-3">
                    <button
                        onClick={() => setShowReceipt(true)}
                        className="w-full h-12 bg-gray-900 text-white rounded-xl font-bold active:scale-95 transition-all flex items-center justify-center gap-2"
                    >
                        <Download className="w-4 h-4" />
                        Voir le reçu
                    </button>
                    <button
                        onClick={onBack}
                        className="w-full h-12 bg-white text-gray-600 border border-gray-200 rounded-xl font-bold active:scale-95 transition-all"
                    >
                        Retour au Wallet
                    </button>
                </div>

                {showReceipt && receiptData && (
                    <TransactionReceipt data={receiptData} onClose={() => setShowReceipt(false)} />
                )}
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-full">
            {/* Header */}
            <div className="bg-white px-6 pt-4 pb-4 border-b border-gray-200 sticky top-0 z-10">
                <div className="flex items-center gap-3">
                    <button onClick={onBack} className="p-2 -ml-2 rounded-lg hover:bg-gray-100">
                        <ArrowLeft className="w-5 h-5 text-gray-700" />
                    </button>
                    <h1 className="font-semibold text-gray-900">Retirer vers MoMoo</h1>
                </div>
            </div>

            <div className="p-6">
                {step === 'details' && (
                    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
                        {/* Balance Preview */}
                        <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl p-6 text-white shadow-lg">
                            <p className="text-white/80 text-sm mb-1">Disponible pour retrait</p>
                            <h2 className="text-3xl font-bold">{walletBalance.toLocaleString()} F</h2>
                        </div>

                        {/* Methods */}
                        <div className="space-y-3">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Choisir le compte de retrait</label>

                            <button
                                onClick={() => setSelectedMethod('tmoney')}
                                className={`w-full p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${selectedMethod === 'tmoney' ? 'border-[#FF6B00] bg-orange-50' : 'border-white bg-white shadow-sm'
                                    }`}
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-inner">T</div>
                                    <div className="text-left">
                                        <p className="font-bold text-gray-900">T-Money</p>
                                        <p className="text-xs text-gray-500">Togocom • {phone}</p>
                                    </div>
                                </div>
                                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedMethod === 'tmoney' ? 'border-[#FF6B00] bg-[#FF6B00]' : 'border-gray-200'}`}>
                                    {selectedMethod === 'tmoney' && <CheckCircle className="w-4 h-4 text-white" />}
                                </div>
                            </button>

                            <button
                                onClick={() => setSelectedMethod('flooz')}
                                className={`w-full p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${selectedMethod === 'flooz' ? 'border-[#00A859] bg-green-50' : 'border-white bg-white shadow-sm'
                                    }`}
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-inner">F</div>
                                    <div className="text-left">
                                        <p className="font-bold text-gray-900">Flooz</p>
                                        <p className="text-xs text-gray-500">Moov Africa • {phone}</p>
                                    </div>
                                </div>
                                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedMethod === 'flooz' ? 'border-[#00A859] bg-[#00A859]' : 'border-gray-200'}`}>
                                    {selectedMethod === 'flooz' && <CheckCircle className="w-4 h-4 text-white" />}
                                </div>
                            </button>
                        </div>

                        {/* Amount */}
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Montant à retirer (FCFA)</label>
                                <input
                                    type="number"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    placeholder="Min. 500 F"
                                    className="w-full h-14 px-4 border border-gray-300 rounded-xl text-2xl font-bold focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                                />
                            </div>

                            <div className="bg-gray-100 rounded-xl p-4 flex items-start gap-3">
                                <Shield className="w-5 h-5 text-gray-600 shrink-0" />
                                <div className="text-xs text-gray-700 space-y-1">
                                    <p>• Frais de réseau : <span className="font-bold">0% (Gratuit via Elna)</span></p>
                                    <p>• Délai moyen : <span className="font-bold">2 à 5 minutes</span></p>
                                </div>
                            </div>

                            {!isOnline && (
                                <div className="bg-orange-50 p-4 rounded-xl flex items-center gap-3 border border-orange-200">
                                    <WifiOff className="w-5 h-5 text-orange-600" />
                                    <p className="text-xs text-orange-800">
                                        Mode hors-ligne : la demande sera mise en attente et envoyée dès reconnexion.
                                    </p>
                                </div>
                            )}

                            <button
                                disabled={!selectedMethod || !amount || parseFloat(amount) < 500}
                                onClick={handleWithdraw}
                                className="w-full h-14 bg-[#FF6B00] disabled:bg-gray-300 text-white rounded-xl font-bold text-lg shadow-lg shadow-orange-200 active:scale-95 transition-all"
                            >
                                Lancer le retrait
                            </button>
                        </div>
                    </div>
                )}

                {step === 'processing' && (
                    <div className="min-h-[400px] flex flex-col items-center justify-center text-center">
                        <div className="relative mb-8">
                            <div className="w-24 h-24 border-4 border-gray-100 rounded-full" />
                            <div className="absolute inset-0 w-24 h-24 border-4 border-[#FF6B00] border-t-transparent rounded-full animate-spin" />
                            <Wallet className="absolute inset-0 m-auto w-10 h-10 text-gray-400" />
                        </div>
                        <h2 className="text-xl font-bold text-gray-900 mb-2">Communication avec le réseau</h2>
                        <p className="text-gray-500 max-w-[200px]">Validation de la demande sur les passerelles de paiement...</p>
                    </div>
                )}
            </div>
        </div>
    );
}
