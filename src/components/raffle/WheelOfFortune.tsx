"use client";
import { useEffect, useState } from 'react';
import { motion, useAnimation, useSpring } from 'framer-motion';
import TransparentSpinner from './TransparentSpinner';
import TransparentWheel from './TransparentWheel';

interface WheelProps {
    participants: string[];
    winner: string | null;
    isRolling: boolean;
    onFinish?: () => void;
}


export default function WheelOfFortune({ participants, winner, isRolling, onFinish }: WheelProps) {
    const needleControls = useAnimation();

    useEffect(() => {
        if (isRolling && winner) {
            const segmentAngle = 360 / participants.length;
            const winnerIndex = participants.indexOf(winner);

            // We want the needle to point at the winner.
            // Segments are drawn starting from -90deg (or 0).
            // Let's say Segment 0 is at 0-X degrees.
            // Needle needs to rotate to Middle of Segment 0.

            // Random extra spins
            const spins = 10;
            // Jitter for realism (land somewhere inside the wedge)
            const jitter = (Math.random() * segmentAngle * 0.8) - (segmentAngle * 0.4);

            // Target Angle
            // If index 0 is at 0 degrees (Right), Center of index 0 is `segmentAngle / 2`.
            // Winner Angle = (winnerIndex * segmentAngle) + (segmentAngle / 2);
            // We add spins (360 * 10).
            const totalRotation = (360 * spins) + (winnerIndex * segmentAngle) + (segmentAngle / 2) + jitter + 90; // +90 to point upward

            needleControls.start({
                rotate: totalRotation,
                transition: { duration: 6, ease: [0.15, 0.80, 0.30, 1] }
            }).then(() => {
                if (onFinish) onFinish();
            });
        } else if (!isRolling && !winner) {
            needleControls.set({ rotate: 90 }); // Start pointing upward
        }
    }, [isRolling, winner, participants, needleControls, onFinish]);

    // Show wheel even with no participants (use placeholder)
    const displayParticipants = participants.length > 0 ? participants : ['Enter', 'Names', 'To', 'Begin'];
    const segmentAngle = 360 / displayParticipants.length;

    // "Groove" Effect: Each segment has dark edges and a transparent center.
    // This creates natural shadow separators between distinct items, works for Odd/Even counts.
    // Logic: Black(Start) -> Transparent(Middle) -> Black(End)
    const gradientStops = displayParticipants.map((_, i) => {
        const start = i * segmentAngle;
        const end = (i + 1) * segmentAngle;
        return `rgba(0,0,0,0.7) ${start}deg, transparent ${start + 15}deg, transparent ${end - 15}deg, rgba(0,0,0,0.7) ${end}deg`;
    }).join(', ');

    const overlayGradient = `conic-gradient(from 0deg, ${gradientStops})`;

    return (
        <div style={{ position: 'relative', width: '800px', height: '800px', margin: '0 auto', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>

            {/* STATIC WHEEL BOARD */}
            <div style={{
                width: '700px',
                height: '700px',
                borderRadius: '50%',
                position: 'relative',
                overflow: 'hidden'
            }}
            >
                {/* Transparent Wheel Background (black removed) */}
                <TransparentWheel size={700} />

                {/* Smoked Segments Overlay */}
                <div style={{
                    position: 'absolute',
                    top: 30, left: 30, right: 30, bottom: 30, // Larger inset for smaller radius
                    borderRadius: '50%',
                    background: overlayGradient,
                    pointerEvents: 'none',
                    zIndex: 1
                }}></div>

                {/* Render Static Segments Text */}
                {displayParticipants.map((p, i) => {
                    // Calculate position for text
                    // Angle for the middle of the segment
                    const angle = (i * segmentAngle) + (segmentAngle / 2);
                    // Convert to radians
                    const rad = angle * (Math.PI / 180);
                    // Radius for text placement. Image is 500px. Radius 250px.
                    // Text should be around 160px from center.
                    // Radius adjusted for 600px wheel (Radius 300)
                    const r = 245; // Increased for 700px wheel
                    const x = Math.cos(rad) * r;
                    const y = Math.sin(rad) * r;

                    const isWinner = !isRolling && winner === p;

                    return (
                        <div key={i} style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            width: '100%',
                            height: '100%',
                            transform: 'translate(-50%, -50%)',
                            pointerEvents: 'none',
                            zIndex: 3
                        }}>
                            {/* Text Label */}
                            <div style={{
                                position: 'absolute',
                                top: `calc(50% + ${y}px)`,
                                left: `calc(50% + ${x}px)`,
                                transform: `translate(-50%, -50%) rotate(${angle + 90}deg)`,
                                textAlign: 'center',
                                textShadow: isWinner
                                    ? '0 0 10px #ffd700, 0 0 20px #ff8c00, 0 0 30px #ff0000'
                                    : '0 2px 4px rgba(0,0,0,0.9), 0 0 8px #000',
                                color: isWinner ? '#fff' : '#ffecb3',
                                fontWeight: isWinner ? 900 : 800,
                                fontSize: participants.length > 20 ? '0.8rem' : '1.1rem',
                                width: '150px',
                                wordWrap: 'break-word',
                                letterSpacing: '1px',
                                transition: 'all 0.5s ease-out'
                            }}>
                                {p}
                            </div>
                        </div>
                    );
                })}

                {/* Center Decor */}
                <div style={{
                    position: 'absolute',
                    top: '50%', left: '50%',
                    width: '40px', height: '40px',
                    transform: 'translate(-50%, -50%)',
                    borderRadius: '50%',
                    background: '#222', // Hidden under spinner anyway
                    zIndex: 10
                }}></div>

            </div>

            {/* SPINNING NEEDLE */}
            <motion.div
                animate={needleControls}
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: '0',
                    height: '0',
                    zIndex: 20
                }}
            >
                {/* 
                  Using the "TransparentSpinner" which loads the original 'gold-spinner.png'
                  and removes the black background via Canvas processing. 
                  Pivot is set to align with rotation center.
                */}
                <TransparentSpinner
                    src="/assets/gold-spinner.png"
                    width={300}
                    pivotX={50}
                    pivotY={69}
                />
            </motion.div>

            {/* UPWARD PIN (The Axis) */}
            <div style={{
                position: 'absolute',
                top: '50%', left: '50%',
                width: '16px', height: '16px',
                transform: 'translate(-50%, -50%)',
                borderRadius: '50%',
                background: 'radial-gradient(circle at 30% 30%, #ffd700, #b8860b)',
                boxShadow: '0 1px 3px rgba(0,0,0,0.8)',
                zIndex: 30, // Above spinner
                border: '1px solid #444',
                pointerEvents: 'none'
            }}>
                <div style={{
                    position: 'absolute', top: '25%', left: '25%', width: '50%', height: '50%',
                    background: '#000', borderRadius: '50%', opacity: 0.3
                }}></div>
            </div>

        </div>
    );
}
