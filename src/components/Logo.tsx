import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => {
    return (
        <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-label="Elna Tech Logo"
        >
            {/* Background shape - subtle tech hex */}
            <defs>
                <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#10B981" />
                    <stop offset="100%" stopColor="#3B82F6" />
                </linearGradient>
            </defs>

            {/* Main abstract 'E' shape */}
            <path
                d="M30 25 H 75 A 5 5 0 0 1 80 30 V 40 A 5 5 0 0 1 75 45 H 45 V 45 H 65 A 5 5 0 0 1 70 50 V 60 A 5 5 0 0 1 65 65 H 45 V 65 H 75 A 5 5 0 0 1 80 70 V 80 A 5 5 0 0 1 75 85 H 30 A 10 10 0 0 1 20 75 V 35 A 10 10 0 0 1 30 25 Z"
                fill="url(#logoGradient)"
            />

            {/* Tech accent dot */}
            <circle cx="82" cy="35" r="5" fill="#10B981" opacity="0.8" />
        </svg>
    );
};
