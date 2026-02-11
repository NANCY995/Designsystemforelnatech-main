import { Download, Share2, CheckCircle, Shield, Printer, X, Copy } from 'lucide-react';
import { Logo } from './Logo';

export interface ReceiptData {
    reference: string;
    type: 'payment' | 'send' | 'withdraw' | 'deposit';
    amount: number;
    date: string;
    time: string;
    recipient?: string;
    sender?: string;
    method?: string;
    fee?: number;
    status: 'completed' | 'pending';
}

export function TransactionReceipt({ data, onClose }: { data: ReceiptData; onClose: () => void }) {
    const handlePrint = () => {
        window.print();
    };

    const copyRef = () => {
        navigator.clipboard.writeText(data.reference);
        // Could add a toast here
    };

    return (
        <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-300">
            <div className="bg-white dark:bg-gray-900 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] print:shadow-none print:max-h-none print:w-full print:max-w-none">

                {/* Close Button - Hide during print */}
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white z-10 print:hidden"
                >
                    <X className="w-6 h-6" />
                </button>

                {/* Receipt Body */}
                <div className="overflow-y-auto print:overflow-visible">
                    {/* Header Banner */}
                    <div className="bg-gradient-to-br from-[#10B981] to-[#059669] px-8 pt-10 pb-16 text-center relative">
                        <div className="absolute top-0 left-0 right-0 h-full overflow-hidden opacity-10">
                            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)]" />
                        </div>

                        <div className="flex flex-col items-center relative z-10">
                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-xl mb-4">
                                <CheckCircle className="w-10 h-10 text-[#10B981]" />
                            </div>
                            <h2 className="text-white text-xl font-bold mb-1">Transaction réussie</h2>
                            <p className="text-white/80 text-sm">Le {data.date} à {data.time}</p>
                        </div>
                    </div>

                    {/* Main Content Card */}
                    <div className="px-6 -mt-8 relative z-20 pb-8">
                        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-100 dark:border-gray-700">
                            <div className="text-center mb-6">
                                <p className="text-gray-500 dark:text-gray-400 text-sm mb-1 uppercase tracking-widest font-bold">Montant</p>
                                <h3 className="text-3xl font-black text-gray-900 dark:text-white">
                                    {data.amount.toLocaleString()} <span className="text-lg font-normal">FCFA</span>
                                </h3>
                            </div>

                            <div className="space-y-4 pt-4 border-t border-dashed border-gray-200 dark:border-gray-700">
                                <div className="flex justify-between items-start">
                                    <span className="text-gray-500 dark:text-gray-400 text-sm text-left">Type</span>
                                    <span className="text-gray-900 dark:text-white font-semibold text-right capitalize">
                                        {data.type === 'send' ? 'Transfert envoyé' :
                                            data.type === 'withdraw' ? 'Retrait Mobile' :
                                                data.type === 'payment' ? 'Paiement marchand' : 'Dépôt'}
                                    </span>
                                </div>

                                {data.recipient && (
                                    <div className="flex justify-between items-start">
                                        <span className="text-gray-500 dark:text-gray-400 text-sm text-left">Destinataire</span>
                                        <span className="text-gray-900 dark:text-white font-semibold text-right">{data.recipient}</span>
                                    </div>
                                )}

                                {data.method && (
                                    <div className="flex justify-between items-start">
                                        <span className="text-gray-500 dark:text-gray-400 text-sm text-left">Moyen utilisé</span>
                                        <span className="text-gray-900 dark:text-white font-semibold text-right">{data.method}</span>
                                    </div>
                                )}

                                <div className="flex justify-between items-start">
                                    <span className="text-gray-500 dark:text-gray-400 text-sm text-left">Frais Elna</span>
                                    <span className="text-[#10B981] font-bold text-right">0 F (Gratuit)</span>
                                </div>

                                <div className="pt-4 mt-2 border-t border-gray-100 dark:border-gray-700">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-gray-500 dark:text-gray-400 text-[10px] uppercase font-bold tracking-tighter">Référence</span>
                                        <button onClick={copyRef} className="text-[#10B981] hover:bg-green-50 p-1 rounded">
                                            <Copy className="w-3 h-3" />
                                        </button>
                                    </div>
                                    <p className="text-xs font-mono text-gray-700 dark:text-gray-300 break-all">{data.reference}</p>
                                </div>
                            </div>
                        </div>

                        {/* Branding Footer */}
                        <div className="mt-8 flex flex-col items-center gap-4 text-center">
                            <div className="flex items-center gap-2 opacity-60">
                                <Logo className="w-6 h-6 text-[#10B981]" />
                                <span className="font-bold text-gray-400 dark:text-gray-600">ELNA TECH</span>
                            </div>
                            <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 rounded-full text-blue-700 dark:text-blue-400 text-[10px] font-bold">
                                <Shield className="w-3 h-3" />
                                REÇU CERTIFIÉ PAR ELNA ESCROW
                            </div>
                        </div>
                    </div>
                </div>

                {/* Actions - Hide during print */}
                <div className="p-6 bg-gray-50 dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700 flex gap-3 print:hidden">
                    <button
                        onClick={handlePrint}
                        className="flex-1 h-12 bg-gray-900 dark:bg-white dark:text-gray-900 text-white rounded-xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-all"
                    >
                        <Download className="w-4 h-4" />
                        PDF / Imprimer
                    </button>
                    <button className="w-12 h-12 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl flex items-center justify-center active:scale-95 transition-all shadow-sm">
                        <Share2 className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                    </button>
                </div>
            </div>

            <style>{`
        @media print {
          body * { visibility: hidden; }
          .print\\:shadow-none { box-shadow: none !important; }
          .fixed { position: absolute !important; }
          .inset-0 { top: 0 !important; left: 0 !important; }
          .bg-black\\/60 { background: white !important; backdrop-filter: none !important; }
          .print\\:hidden { display: none !important; }
          .bg-gradient-to-br { background: #10B981 !important; color: white !important; -webkit-print-color-adjust: exact; }
          .overflow-y-auto { overflow: visible !important; }
          .max-h-\\[90vh\\] { max-height: none !important; }
          /* Show only the receipt */
          .fixed.inset-0, .fixed.inset-0 * { visibility: visible; }
        }
      `}</style>
        </div>
    );
}
