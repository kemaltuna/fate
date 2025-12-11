import React from 'react';

export type SpinnerVariant = 'DAGGER' | 'ARROW' | 'SKELETON';

interface SpinnerProps {
    variant: SpinnerVariant;
}

export default function Spinner({ variant }: SpinnerProps) {

    // Common dimensions
    const width = 300;
    const height = 80;
    const viewBox = `0 0 ${width} ${height}`;

    // Center of rotation (The Pivot) is assumed to be at x=55, y=40 (middle of height)
    // We adjust the container in WheelOfFortune to translate(-55px, -50%).

    if (variant === 'SKELETON') {
        return (
            <div style={{
                position: 'absolute',
                top: 0, left: 0,
                width: `${width}px`, height: `${height}px`,
                transform: 'translate(-35px, -50%)', // Skeleton pivot is the wrist (left)
                filter: 'drop-shadow(5px 5px 5px rgba(0,0,0,0.8))'
            }}>
                <svg width={width} height={height} viewBox={viewBox} fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <linearGradient id="bone-grad" x1="0" y1="0" x2="300" y2="0">
                            <stop offset="0" stopColor="#dcdcdc" />
                            <stop offset="0.5" stopColor="#f5f5f5" />
                            <stop offset="1" stopColor="#cfcfcf" />
                        </linearGradient>
                        <filter id="shadow">
                            <feDropShadow dx="2" dy="2" stdDeviation="2" floodColor="#000" floodOpacity="0.5" />
                        </filter>
                    </defs>
                    {/* Wrist Bone (Pivot Area) */}
                    <path d="M10 25 Q 40 25, 60 35 Q 40 45, 10 55 Z" fill="#b0b0b0" stroke="#555" />

                    {/* Metacarpals (Hand bones) */}
                    <path d="M60 35 L 120 30" stroke="url(#bone-grad)" strokeWidth="12" strokeLinecap="round" />
                    <path d="M60 40 L 115 50" stroke="url(#bone-grad)" strokeWidth="11" strokeLinecap="round" />

                    {/* Index Finger (Pointing) */}
                    {/* Proximal */}
                    <path d="M120 30 L 180 28" stroke="url(#bone-grad)" strokeWidth="10" strokeLinecap="round" />
                    {/* Intermediate */}
                    <path d="M180 28 L 230 28" stroke="url(#bone-grad)" strokeWidth="9" strokeLinecap="round" />
                    {/* Distal (Tip) */}
                    <path d="M230 28 L 270 28" stroke="url(#bone-grad)" strokeWidth="8" strokeLinecap="round" />

                    {/* Knuckles */}
                    <circle cx="120" cy="30" r="7" fill="#e0e0e0" />
                    <circle cx="180" cy="28" r="6" fill="#e0e0e0" />
                    <circle cx="230" cy="28" r="5" fill="#e0e0e0" />

                    {/* Fingernail */}
                    <path d="M270 24 L 285 28 L 270 32 Z" fill="#deb887" opacity="0.8" />
                </svg>
            </div>
        );
    }

    if (variant === 'ARROW') {
        return (
            <div style={{
                position: 'absolute',
                top: 0, left: 0,
                width: `${width}px`, height: `${height}px`,
                transform: 'translate(-55px, -50%)',
                filter: 'drop-shadow(3px 4px 6px rgba(0,0,0,0.9))'
            }}>
                <svg width={width} height={height} viewBox={viewBox} fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <linearGradient id="iron-grad" x1="0" y1="0" x2="0" y2="100%">
                            <stop offset="0%" stopColor="#434343" />
                            <stop offset="50%" stopColor="#8a8a8a" />
                            <stop offset="100%" stopColor="#2c3e50" />
                        </linearGradient>
                        <linearGradient id="iron-shine" x1="0" y1="0" x2="300" y2="0">
                            <stop offset="0%" stopColor="#555" />
                            <stop offset="50%" stopColor="#fff" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#555" />
                        </linearGradient>
                        <filter id="glow-blue">
                            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                            <feMerge>
                                <feMergeNode in="coloredBlur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                    </defs>

                    {/* Shaft */}
                    <rect x="55" y="36" width="200" height="8" fill="url(#iron-grad)" stroke="#111" />

                    {/* Arrow Head */}
                    <path d="M250 25 L 300 40 L 250 55 L 260 40 Z" fill="#a0a0a0" stroke="#000" strokeWidth="2" />
                    <path d="M260 40 L 250 25" stroke="#fff" strokeWidth="1" opacity="0.5" />

                    {/* Fletching (Feathers) - Stylized Metal */}
                    <path d="M55 36 L 20 20 L 35 40 L 25 60 L 55 44 Z" fill="#666" stroke="#222" />

                    {/* Pivot Hub */}
                    <circle cx="55" cy="40" r="20" fill="url(#iron-grad)" stroke="#222" strokeWidth="3" />
                    {/* Runes on Shaft */}
                    <path d="M80 40 L 90 40 M 85 35 L 85 45" stroke="#00f0ff" strokeWidth="2" filter="url(#glow-blue)" />
                    <path d="M110 40 L 120 40 M 110 35 L 120 45" stroke="#00f0ff" strokeWidth="2" filter="url(#glow-blue)" />
                    <path d="M140 35 L 145 45 L 150 35" stroke="#00f0ff" strokeWidth="2" filter="url(#glow-blue)" />

                    {/* The Hole */}
                    <circle cx="55" cy="40" r="6" fill="#111" stroke="#555" strokeWidth="2" />
                </svg>
            </div>
        );
    }

    // Default: 'DAGGER' (The Gold one)
    return (
        <div style={{
            position: 'absolute',
            top: '0', left: '0',
            width: '300px', height: '60px',
            transform: 'translate(-55px, -50%)',
            filter: 'drop-shadow(3px 5px 5px rgba(0,0,0,0.8))'
        }}>
            <svg width="300" height="60" viewBox="0 0 300 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="gold-grad" x1="0" y1="0" x2="300" y2="60" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#b8860b" />
                        <stop offset="30%" stopColor="#ffd700" />
                        <stop offset="50%" stopColor="#fff" />
                        <stop offset="70%" stopColor="#ffd700" />
                        <stop offset="100%" stopColor="#b8860b" />
                    </linearGradient>
                    <radialGradient id="jewel-red" cx="0.5" cy="0.5" r="0.5">
                        <stop offset="0%" stopColor="#ff4d4d" />
                        <stop offset="100%" stopColor="#800000" />
                    </radialGradient>
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                <path d="M80 30 L290 30 L280 20 L85 24 Z" fill="url(#gold-grad)" />
                <path d="M80 30 L290 30 L280 40 L85 36 Z" fill="#b8860b" />
                <path d="M85 20 L280 20 L300 30 L280 40 L85 40 L80 30 Z" fill="url(#gold-grad)" stroke="#5e4b15" strokeWidth="1" />

                <path d="M100 30 L260 30" stroke="#8a6d1c" strokeWidth="1" />
                <circle cx="120" cy="30" r="2" fill="#5e4b15" />
                <circle cx="150" cy="30" r="2" fill="#5e4b15" />
                <circle cx="180" cy="30" r="2" fill="#5e4b15" />
                <circle cx="210" cy="30" r="2" fill="#5e4b15" />

                <path d="M55 30 L10 10 L0 30 L10 50 L55 30 Z" fill="url(#gold-grad)" stroke="#5e4b15" strokeWidth="1" />

                <circle cx="55" cy="30" r="22" fill="url(#gold-grad)" stroke="#5e4b15" strokeWidth="2" />
                <circle cx="55" cy="30" r="16" fill="#1a1a1d" />

                <circle cx="55" cy="30" r="8" fill="rgba(0,0,0,0.5)" stroke="#b8860b" strokeWidth="2" />

                <circle cx="55" cy="12" r="4" fill="url(#jewel-red)" filter="url(#glow)" />
                <circle cx="55" cy="48" r="4" fill="url(#jewel-red)" filter="url(#glow)" />
                <circle cx="37" cy="30" r="4" fill="url(#jewel-red)" filter="url(#glow)" />
                <circle cx="73" cy="30" r="4" fill="url(#jewel-red)" filter="url(#glow)" />
            </svg>
        </div>
    );
}
