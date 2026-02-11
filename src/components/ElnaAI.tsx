import { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, TrendingUp, AlertTriangle, CheckCircle2, ArrowRight, Zap } from 'lucide-react';
import { useBusinessIntelligence, BusinessAction } from '../hooks/useBusinessIntelligence';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  actions?: BusinessAction[];
}

export function ElnaAI() {
  const bi = useBusinessIntelligence();
  const [isOpen, setIsOpen] = useState(false);
  const [activeMode, setActiveMode] = useState<'chat' | 'briefing'>('chat');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Bonjour ! Je suis Elna AI 🤖. Je surveille votre business 24/7. Souhaitez-vous un briefing sur votre stock et votre crédit ?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Simulate AI response
    setTimeout(() => {
      let responseText = "Je ne suis pas sûr de comprendre. Essayez de demander des prix ou un 'briefing'.";
      let actions: BusinessAction[] = [];

      const lowerInput = userMsg.text.toLowerCase();

      if (lowerInput.includes('briefing') || lowerInput.includes('santé') || lowerInput.includes('status')) {
        responseText = `Voici votre état de santé business :\n• Score Crédit : ${bi.creditScore} (${bi.creditGrade})\n• Stock : ${bi.lowStockProducts.length > 0 ? bi.lowStockProducts.length + ' articles bas' : 'Tout est OK'}\n• Risques : ${bi.riskIndicators.length || 0} détectés.`;
        actions = bi.suggestedActions;
      } else if ((lowerInput.includes('riz') && lowerInput.includes('cher')) || (lowerInput.includes('prix') && lowerInput.includes('riz'))) {
        responseText = "Le sac de riz le moins cher aujourd'hui est le 'Riz Parfumé 50kg' à 28,000 F chez Mamadou Store. 📉 C'est le moment d'acheter !";
      } else if (lowerInput.includes('crédit') || lowerInput.includes('credit')) {
        responseText = `Votre score est de ${bi.creditScore}. Vous êtes en excellente position pour obtenir une avance.`;
        actions = bi.suggestedActions.filter(a => a.type === 'credit');
      } else if (lowerInput.includes('bonjour') || lowerInput.includes('salut')) {
        responseText = "Bonjour ! Comment puis-je vous aider à optimiser votre business aujourd'hui ?";
      }

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: 'bot',
        timestamp: new Date(),
        actions: actions.length > 0 ? actions : undefined
      };
      setMessages(prev => [...prev, botMsg]);
    }, 1000);
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-32 right-6 z-[100] bg-gradient-to-br from-[#10B981] to-[#3B82F6] text-white p-4 rounded-2xl shadow-2xl hover:shadow-[#10B981]/40 hover:scale-110 active:scale-95 transition-all duration-300 animate-bounce"
          aria-label="Ouvrir Elna AI"
          style={{ animationDuration: '3s' }}
        >
          <div className="relative">
            <Bot className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 border-2 border-white rounded-full"></span>
          </div>
        </button>
      )}

      {/* Chat Interface */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 z-[100] w-[calc(100%-2rem)] sm:w-96 bg-white dark:bg-gray-800 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-300 max-h-[80vh]">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#10B981] to-[#3B82F6] p-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-xl backdrop-blur-md">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <h3 className="text-white font-bold text-base leading-tight">Elna AI</h3>
                <div className="flex gap-2 mt-1">
                  <button
                    onClick={() => setActiveMode('chat')}
                    className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider transition-colors ${activeMode === 'chat' ? 'bg-white text-[#10B981]' : 'bg-white/20 text-white'}`}
                  >
                    Chat
                  </button>
                  <button
                    onClick={() => setActiveMode('briefing')}
                    className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider transition-colors ${activeMode === 'briefing' ? 'bg-white text-[#3B82F6]' : 'bg-white/20 text-white'}`}
                  >
                    Briefing
                  </button>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-white/10 text-white/80 hover:text-white transition-all"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50 dark:bg-gray-900/50 backdrop-blur-sm" ref={scrollRef}>
            {activeMode === 'briefing' ? (
              <div className="space-y-4 animate-in fade-in slide-in-from-top-4">
                <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                  <h4 className="text-xs font-bold text-gray-500 uppercase mb-3 flex items-center gap-2">
                    <TrendingUp className="w-3 h-3" />
                    Santé Financière
                  </h4>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{bi.creditScore}</p>
                      <p className="text-[10px] text-gray-500">Score de confiance</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-[#10B981]">{bi.creditGrade}</p>
                      <p className="text-[10px] text-gray-500">Rang {bi.creditGrade}</p>
                    </div>
                  </div>
                </div>

                {bi.suggestedActions.map(action => (
                  <div key={action.id} className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border-l-4 border-l-[#10B981] border border-gray-100 dark:border-gray-700">
                    <div className="flex items-start justify-between mb-2">
                      <h5 className="text-sm font-bold text-gray-900 dark:text-white">{action.title}</h5>
                      {action.priority === 'high' && <AlertTriangle className="w-4 h-4 text-amber-500" />}
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">{action.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 px-2 py-1 rounded-md">
                        {action.impact}
                      </span>
                      <button className="text-xs font-bold text-[#10B981] flex items-center gap-1">
                        Agir <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              messages.map((msg) => (
                <div key={msg.id} className="space-y-2">
                  <div className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm transition-all animate-in zoom-in-95 duration-200 ${msg.sender === 'user'
                      ? 'bg-gradient-to-br from-[#3B82F6] to-[#2563EB] text-white rounded-tr-none'
                      : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-gray-700 rounded-tl-none'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                  {msg.actions && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {msg.actions.map(action => (
                        <button
                          key={action.id}
                          className="text-[10px] font-bold bg-[#10B981]/10 text-[#10B981] dark:bg-[#10B981]/20 px-3 py-2 rounded-xl flex items-center gap-1.5 hover:bg-[#10B981] hover:text-white transition-all border border-[#10B981]/20"
                        >
                          <Zap className="w-3 h-3" />
                          {action.actionLabel}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700">
            <form
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="flex gap-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ex: Quel est le prix du riz ?"
                className="flex-1 bg-gray-100 dark:bg-gray-900 border-2 border-transparent focus:border-[#10B981] rounded-2xl px-5 py-3 text-sm dark:text-white outline-none transition-all placeholder:text-gray-400"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="bg-[#10B981] text-white w-12 h-12 flex items-center justify-center rounded-2xl hover:bg-[#059669] disabled:opacity-50 disabled:grayscale transition-all shadow-lg shadow-[#10B981]/20 active:scale-90"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
