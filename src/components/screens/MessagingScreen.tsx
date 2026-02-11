import { ArrowLeft, Send, Paperclip, Image, Mic, Phone, Video, MoreVertical } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'contact';
    timestamp: number;
    status?: 'sent' | 'delivered' | 'read';
}

interface Contact {
    id: string;
    name: string;
    avatar?: string;
    online?: boolean;
    phone?: string;
}

export function MessagingScreen({
    onBack,
    onCall,
    contact
}: {
    onBack: () => void;
    onCall?: () => void;
    contact?: Contact;
}) {
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: 'Bonjour, je suis intéressé par votre produit Riz parfumé 50kg',
            sender: 'user',
            timestamp: Date.now() - 3600000,
            status: 'read'
        },
        {
            id: '2',
            text: 'Bonjour ! Merci pour votre intérêt. Le produit est disponible en stock.',
            sender: 'contact',
            timestamp: Date.now() - 3500000,
        },
        {
            id: '3',
            text: 'Parfait ! Est-ce que vous livrez à Adidogomé ?',
            sender: 'user',
            timestamp: Date.now() - 3400000,
            status: 'read'
        },
        {
            id: '4',
            text: 'Oui bien sûr ! La livraison est gratuite pour Adidogomé. Nous livrons sous 24h.',
            sender: 'contact',
            timestamp: Date.now() - 3300000,
        },
    ]);

    const messagesEndRef = useRef<HTMLDivElement>(null);

    const currentContact = contact || {
        id: 'seller-1',
        name: 'Mamadou Store',
        avatar: 'MS',
        online: true,
        phone: '+228 90 12 34 56'
    };

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = () => {
        if (!message.trim()) return;

        const newMessage: Message = {
            id: Date.now().toString(),
            text: message,
            sender: 'user',
            timestamp: Date.now(),
            status: 'sent'
        };

        setMessages([...messages, newMessage]);
        setMessage('');

        // Simulate response
        setTimeout(() => {
            const response: Message = {
                id: (Date.now() + 1).toString(),
                text: 'Message bien reçu ! Je vous réponds dans quelques instants.',
                sender: 'contact',
                timestamp: Date.now(),
            };
            setMessages(prev => [...prev, response]);
        }, 2000);
    };

    const formatTime = (timestamp: number) => {
        const date = new Date(timestamp);
        return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="bg-white dark:bg-gray-900 min-h-full flex flex-col">
            {/* Header */}
            <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3 sticky top-0 z-10">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                        <button onClick={onBack} className="p-2 -ml-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                            <ArrowLeft className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                        </button>
                        <div className="w-10 h-10 bg-gradient-to-br from-[#10B981] to-[#059669] rounded-full flex items-center justify-center text-white font-bold text-sm">
                            {currentContact.avatar || currentContact.name.substring(0, 2).toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                            <h1 className="font-semibold text-gray-900 dark:text-white truncate">{currentContact.name}</h1>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                {currentContact.online ? (
                                    <span className="flex items-center gap-1">
                                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                        En ligne
                                    </span>
                                ) : 'Hors ligne'}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={onCall}
                            className="w-10 h-10 rounded-full bg-[#10B981] hover:bg-[#059669] flex items-center justify-center transition-colors"
                        >
                            <Phone className="w-5 h-5 text-white" />
                        </button>
                        <button className="w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center">
                            <MoreVertical className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-900">
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}
                    >
                        <div className={`max-w-[75%] ${msg.sender === 'user' ? 'order-2' : 'order-1'}`}>
                            <div
                                className={`rounded-2xl px-4 py-2.5 ${msg.sender === 'user'
                                        ? 'bg-[#10B981] text-white rounded-br-sm'
                                        : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-bl-sm'
                                    }`}
                            >
                                <p className="text-sm leading-relaxed break-words">{msg.text}</p>
                            </div>
                            <div className={`flex items-center gap-1 mt-1 px-1 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <span className="text-[10px] text-gray-500 dark:text-gray-400">
                                    {formatTime(msg.timestamp)}
                                </span>
                                {msg.sender === 'user' && msg.status && (
                                    <span className="text-[10px] text-gray-400">
                                        {msg.status === 'sent' && '✓'}
                                        {msg.status === 'delivered' && '✓✓'}
                                        {msg.status === 'read' && <span className="text-[#10B981]">✓✓</span>}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-4 safe-area-bottom">
                <div className="flex items-end gap-2">
                    <button className="w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center mb-1">
                        <Paperclip className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                    </button>
                    <button className="w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center mb-1">
                        <Image className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                    </button>
                    <div className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-3xl px-4 py-2 flex items-center gap-2">
                        <input
                            type="text"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Écrivez un message..."
                            className="flex-1 bg-transparent outline-none text-sm text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                        />
                        <button className="p-1">
                            <Mic className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                        </button>
                    </div>
                    <button
                        onClick={handleSend}
                        disabled={!message.trim()}
                        className="w-12 h-12 rounded-full bg-[#10B981] hover:bg-[#059669] disabled:bg-gray-300 dark:disabled:bg-gray-600 flex items-center justify-center transition-all active:scale-95"
                    >
                        <Send className="w-5 h-5 text-white" />
                    </button>
                </div>
            </div>
        </div>
    );
}
