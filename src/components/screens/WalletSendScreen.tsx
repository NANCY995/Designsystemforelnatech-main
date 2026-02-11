import { ArrowLeft, Send, Phone, User, Shield, CheckCircle, WifiOff, Download } from 'lucide-react';
import { useState } from 'react';
import confetti from 'canvas-confetti';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import { useSyncQueue } from '../../hooks/useSyncQueue';
import { TransactionReceipt, ReceiptData } from '../TransactionReceipt';

export function WalletSendScreen({ onBack }: { onBack: () => void }) {
    const isOnline = useOnlineStatus();
    const { addToQueue } = useSyncQueue();
    const [step, setStep] = useState<'details' | 'confirm' | 'processing' | 'success'>('details');
    const [recipientPhone, setRecipientPhone] = useState('');
    const [amount, setAmount] = useState('');
    const [note, setNote] = useState('');
    const [showReceipt, setShowReceipt] = useState(false);
    const [receiptData, setReceiptData] = useState<ReceiptData | null>(null);

    const walletBalance = 2450000;

    const handleSend = () => {
        setStep('processing');

        setTimeout(() => {
            const reference = `SEND-${Date.now()}`;

            // Add to sync queue
            addToQueue({
                type: 'PAYMENT_RECEIPT',
                data: {
                    type: 'send',
                    reference,
                    amount: parseFloat(amount),
                    recipient: recipientPhone,
                    note: note
                },
            });

            setReceiptData({
                reference,
                type: 'send',
                amount: parseFloat(amount),
                date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
                time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
                recipient: recipientPhone,
                status: 'completed'
            });

            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#10B981', '#3B82F6']
            });
            setStep('success');
        }, 2000);
    };

    if (step === 'success') {
        return (
            <div className="bg-white min-h-full flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-500">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="w-12 h-12 text-[#10B981]" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Transfert réussi !</h2>
                <p className="text-gray-600 mb-8">
                    Votre transfert de <span className="font-bold text-gray-900">{parseFloat(amount).toLocaleString()} F</span> a été envoyé avec succès au {recipientPhone}.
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
                    <h1 className="font-semibold text-gray-900">Envoyer de l'argent</h1>
                </div>
            </div>

            <div className="p-6">
                {step === 'details' && (
                    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
                        <div className="bg-blue-600 rounded-2xl p-6 text-white shadow-lg">
                            <p className="text-blue-100 text-sm mb-1">Votre solde</p>
                            <h2 className="text-3xl font-bold">{walletBalance.toLocaleString()} F</h2>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Numéro du destinataire</label>
                                <div className="relative">
                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="tel"
                                        value={recipientPhone}
                                        onChange={(e) => setRecipientPhone(e.target.value)}
                                        placeholder="90 00 00 00"
                                        className="w-full h-12 pl-12 pr-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Montant (FCFA)</label>
                                <input
                                    type="number"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    placeholder="0"
                                    className="w-full h-12 px-4 border border-gray-300 rounded-xl text-2xl font-bold focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Note (facultatif)</label>
                                <textarea
                                    value={note}
                                    onChange={(e) => setNote(e.target.value)}
                                    placeholder="Ex: Paiement facture..."
                                    className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                    rows={3}
                                />
                            </div>

                            <div className="bg-amber-50 rounded-xl p-4 flex items-start gap-3 border border-amber-100">
                                <Shield className="w-5 h-5 text-amber-600 shrink-0" />
                                <p className="text-xs text-amber-800 leading-relaxed">
                                    Vérifiez bien le numéro du destinataire. Les transferts Elna Tech sont instantanés et irréversibles.
                                </p>
                            </div>

                            <button
                                disabled={!recipientPhone || !amount}
                                onClick={() => setStep('confirm')}
                                className="w-full h-14 bg-blue-600 disabled:bg-gray-300 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-200 active:scale-95 transition-all flex items-center justify-center gap-2"
                            >
                                Continuer
                            </button>
                        </div>
                    </div>
                )}

                {step === 'confirm' && (
                    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
                        <div className="text-center py-8">
                            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <User className="w-10 h-10 text-blue-600" />
                            </div>
                            <h2 className="text-xl font-bold text-gray-900">Confirmer le transfert</h2>
                            <p className="text-gray-500">Vers {recipientPhone}</p>
                        </div>

                        <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
                            <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                                <span className="text-gray-500">Montant</span>
                                <span className="text-xl font-bold text-gray-900">{parseFloat(amount).toLocaleString()} F</span>
                            </div>
                            <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                                <span className="text-gray-500">Frais</span>
                                <span className="text-green-600 font-semibold">Gratuit</span>
                            </div>
                            <div className="flex justify-between items-center pt-2">
                                <span className="font-semibold text-gray-900">Total à débiter</span>
                                <span className="text-xl font-bold text-blue-600">{parseFloat(amount).toLocaleString()} F</span>
                            </div>
                        </div>

                        {!isOnline && (
                            <div className="bg-orange-50 p-4 rounded-xl flex items-center gap-3 border border-orange-200">
                                <WifiOff className="w-5 h-5 text-orange-600" />
                                <p className="text-xs text-orange-800">
                                    Mode hors-ligne : la transaction sera exécutée dès que la connexion sera rétablie.
                                </p>
                            </div>
                        )}

                        <div className="flex gap-3">
                            <button
                                onClick={() => setStep('details')}
                                className="flex-1 h-14 bg-gray-100 text-gray-700 rounded-xl font-bold"
                            >
                                Modifier
                            </button>
                            <button
                                onClick={handleSend}
                                className="flex-[2] h-14 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-200 active:scale-95 transition-all"
                            >
                                Confirmer l'envoi
                            </button>
                        </div>
                    </div>
                )}

                {step === 'processing' && (
                    <div className="min-h-[400px] flex flex-col items-center justify-center">
                        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-6" />
                        <h2 className="text-xl font-bold text-gray-900 mb-2">Traitement en cours</h2>
                        <p className="text-gray-500">Veuillez patienter...</p>
                    </div>
                )}
            </div>
        </div>
    );
}
