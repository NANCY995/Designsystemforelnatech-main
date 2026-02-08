import { useState, useRef, useEffect } from 'react';
import { Bot, Send, X } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export function ElnaAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Bonjour ! Je suis Elna AI 🤖. Je peux vous aider à trouver les meilleurs prix ou gérer votre compte. Essayez 'Quel est le riz le moins cher ?'",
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
      let responseText = "Je ne suis pas sûr de comprendre. Essayez de demander des prix ou de l'aide pour votre crédit.";
      
      const lowerInput = userMsg.text.toLowerCase();
      
      // Logique de réponse simulée (NLP basique)
      if ((lowerInput.includes('riz') && lowerInput.includes('cher')) || (lowerInput.includes('prix') && lowerInput.includes('riz'))) {
        responseText = "Le sac de riz le moins cher aujourd'hui est le 'Riz Parfumé 50kg' à 28,000 F chez Mamadou Store (Zone Tokoin). 📉 C'est 8% moins cher que la moyenne !";
      } else if (lowerInput.includes('sucre') && (lowerInput.includes('prix') || lowerInput.includes('combien'))) {
        responseText = "Le sucre blanc 50kg est stable à 42,000 F. Koffi Distrib à Agoè a du stock disponible actuellement.";
      } else if (lowerInput.includes('huile') && (lowerInput.includes('prix') || lowerInput.includes('combien'))) {
        responseText = "Attention, le prix de l'huile est en hausse (+12%). Le meilleur prix est 46,000 F pour 20L chez Grace Trading.";
      } else if (lowerInput.includes('crédit') || lowerInput.includes('credit') || lowerInput.includes('prêt')) {
        responseText = "Je peux initier une demande de crédit pour vous. 🏦 Basé sur vos ventes, vous êtes éligible jusqu'à 500,000 FCFA. Souhaitez-vous continuer ?";
      } else if (lowerInput.includes('oui') && messages.some(m => m.text.includes('crédit'))) {
         responseText = "Parfait ! J'ai pré-rempli votre dossier. Un agent vous contactera dans les 15 minutes pour finaliser. Référence: #CRED-992.";
      } else if (lowerInput.includes('bonjour') || lowerInput.includes('salut') || lowerInput.includes('hello')) {
        responseText = "Bonjour ! 👋 Je suis l'assistant intelligent d'Elna Tech. Je surveille les prix du marché pour vous. Une question sur le riz, l'huile ou le sucre ?";
      }

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: 'bot',
        timestamp: new Date()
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
          className="fixed bottom-24 right-4 z-40 bg-gradient-to-r from-[#10B981] to-[#3B82F6] text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 animate-bounce"
          aria-label="Ouvrir Elna AI"
          style={{ animationDuration: '3s' }}
        >
          <Bot className="w-6 h-6" />
        </button>
      )}

      {/* Chat Interface */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 z-40 w-80 md:w-96 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#10B981] to-[#3B82F6] p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-white/20 p-1.5 rounded-lg backdrop-blur-sm">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm">Elna AI</h3>
                <p className="text-white/80 text-xs flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  En ligne
                </p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="h-80 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-900" ref={scrollRef}>
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    msg.sender === 'user'
                      ? 'bg-[#3B82F6] text-white rounded-tr-none'
                      : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-tl-none shadow-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-3 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Posez une question..."
                className="flex-1 bg-gray-100 dark:bg-gray-900 border-0 rounded-xl px-4 text-sm focus:ring-2 focus:ring-[#10B981] dark:text-white outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="bg-[#10B981] text-white p-2.5 rounded-xl hover:bg-[#059669] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
