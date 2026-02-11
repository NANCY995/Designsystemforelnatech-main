import { X, Mic, MicOff, Volume2, VolumeX, PhoneOff, Video, VideoOff, User } from 'lucide-react';
import { useState, useEffect } from 'react';

interface Contact {
    name: string;
    avatar?: string;
    phone?: string;
}

export function CallScreen({
    onEnd,
    contact,
    callType = 'outgoing'
}: {
    onEnd: () => void;
    contact?: Contact;
    callType?: 'incoming' | 'outgoing' | 'active';
}) {
    const [status, setStatus] = useState<'ringing' | 'connecting' | 'active' | 'ended'>(
        callType === 'incoming' ? 'ringing' : 'connecting'
    );
    const [duration, setDuration] = useState(0);
    const [isMuted, setIsMuted] = useState(false);
    const [isSpeaker, setIsSpeaker] = useState(false);
    const [isVideoOn, setIsVideoOn] = useState(false);

    const currentContact = contact || {
        name: 'Mamadou Store',
        avatar: 'MS',
        phone: '+228 90 12 34 56'
    };

    useEffect(() => {
        if (callType === 'outgoing') {
            // Simulate connecting
            const connectTimer = setTimeout(() => {
                setStatus('active');
            }, 3000);

            return () => clearTimeout(connectTimer);
        }
    }, [callType]);

    useEffect(() => {
        if (status === 'active') {
            const interval = setInterval(() => {
                setDuration(prev => prev + 1);
            }, 1000);

            return () => clearInterval(interval);
        }
    }, [status]);

    const formatDuration = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handleAnswer = () => {
        setStatus('active');
    };

    const handleEnd = () => {
        setStatus('ended');
        setTimeout(() => {
            onEnd();
        }, 1500);
    };

    return (
        <div className="fixed inset-0 z-[70] bg-gradient-to-br from-[#10B981] to-[#059669] flex flex-col items-center justify-between p-8 text-white animate-in fade-in duration-300">
            {/* Top Section */}
            <div className="w-full flex justify-end">
                <button
                    onClick={onEnd}
                    className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center backdrop-blur-sm"
                >
                    <X className="w-6 h-6" />
                </button>
            </div>

            {/* Center - Contact Info */}
            <div className="flex flex-col items-center gap-6 flex-1 justify-center">
                <div className="relative">
                    {/* Avatar */}
                    <div className="w-32 h-32 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-4xl font-bold mb-4 border-4 border-white/40">
                        {currentContact.avatar || <User className="w-16 h-16" />}
                    </div>

                    {/* Pulse animation for ringing */}
                    {status === 'ringing' && (
                        <>
                            <div className="absolute inset-0 w-32 h-32 bg-white/20 rounded-full animate-ping"></div>
                            <div className="absolute inset-0 w-32 h-32 bg-white/10 rounded-full animate-pulse"></div>
                        </>
                    )}
                </div>

                <div className="text-center space-y-2">
                    <h2 className="text-3xl font-bold">{currentContact.name}</h2>
                    <p className="text-white/80">{currentContact.phone}</p>

                    <div className="mt-4">
                        {status === 'ringing' && (
                            <p className="text-xl text-white/90 animate-pulse">Appel entrant...</p>
                        )}
                        {status === 'connecting' && (
                            <p className="text-xl text-white/90 animate-pulse">Connexion...</p>
                        )}
                        {status === 'active' && (
                            <p className="text-2xl font-mono">{formatDuration(duration)}</p>
                        )}
                        {status === 'ended' && (
                            <p className="text-xl text-white/90">Appel terminé</p>
                        )}
                    </div>
                </div>

                {/* Call quality indicator for active calls */}
                {status === 'active' && (
                    <div className="flex items-center gap-2 text-sm text-white/70">
                        <div className="flex gap-1">
                            <div className="w-1 h-3 bg-white/60 rounded-full animate-[wave_1s_ease-in-out_infinite]"></div>
                            <div className="w-1 h-4 bg-white/70 rounded-full animate-[wave_1s_ease-in-out_0.1s_infinite]"></div>
                            <div className="w-1 h-5 bg-white/80 rounded-full animate-[wave_1s_ease-in-out_0.2s_infinite]"></div>
                            <div className="w-1 h-4 bg-white/70 rounded-full animate-[wave_1s_ease-in-out_0.3s_infinite]"></div>
                        </div>
                        <span>Excellente qualité</span>
                    </div>
                )}
            </div>

            {/* Bottom Controls */}
            <div className="w-full max-w-md">
                {status === 'ringing' ? (
                    <div className="flex justify-center gap-8">
                        <button
                            onClick={handleEnd}
                            className="w-20 h-20 rounded-full bg-red-500 hover:bg-red-600 flex items-center justify-center shadow-lg shadow-red-500/50 active:scale-95 transition-all"
                        >
                            <PhoneOff className="w-8 h-8" />
                        </button>
                        <button
                            onClick={handleAnswer}
                            className="w-20 h-20 rounded-full bg-green-500 hover:bg-green-600 flex items-center justify-center shadow-lg shadow-green-500/50 active:scale-95 transition-all animate-pulse"
                        >
                            <PhoneOff className="w-8 h-8 rotate-[135deg]" />
                        </button>
                    </div>
                ) : status === 'ended' ? (
                    <div className="text-center">
                        <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mx-auto">
                            <PhoneOff className="w-10 h-10" />
                        </div>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {/* Action buttons */}
                        <div className="flex justify-center gap-6">
                            <button
                                onClick={() => setIsMuted(!isMuted)}
                                className={`w-16 h-16 rounded-full flex flex-col items-center justify-center gap-1 transition-all active:scale-95 ${isMuted ? 'bg-white text-[#10B981]' : 'bg-white/20 backdrop-blur-sm hover:bg-white/30'
                                    }`}
                            >
                                {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                            </button>

                            <button
                                onClick={() => setIsSpeaker(!isSpeaker)}
                                className={`w-16 h-16 rounded-full flex flex-col items-center justify-center gap-1 transition-all active:scale-95 ${isSpeaker ? 'bg-white text-[#10B981]' : 'bg-white/20 backdrop-blur-sm hover:bg-white/30'
                                    }`}
                            >
                                {isSpeaker ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
                            </button>

                            <button
                                onClick={() => setIsVideoOn(!isVideoOn)}
                                className={`w-16 h-16 rounded-full flex flex-col items-center justify-center gap-1 transition-all active:scale-95 ${isVideoOn ? 'bg-white text-[#10B981]' : 'bg-white/20 backdrop-blur-sm hover:bg-white/30'
                                    }`}
                            >
                                {isVideoOn ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
                            </button>
                        </div>

                        {/* End call button */}
                        <div className="flex justify-center">
                            <button
                                onClick={handleEnd}
                                className="w-20 h-20 rounded-full bg-red-500 hover:bg-red-600 flex items-center justify-center shadow-2xl shadow-red-500/50 active:scale-95 transition-all"
                            >
                                <PhoneOff className="w-8 h-8" />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <style>{`
        @keyframes wave {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(1.5); }
        }
      `}</style>
        </div>
    );
}
