"use client";
import { useEffect, useRef, useState } from 'react';

// Pivot Point: Best guess for the "Gold Spinner" image.
// Based on typical dagger images, the hilt (hole) is near the left or bottom.
// We'll expose props to tune this.
interface TransparentSpinnerProps {
    src: string;
    width?: number;
    pivotX?: number; // Percent %
    pivotY?: number; // Percent %
}

export default function TransparentSpinner({
    src,
    width = 300,
    pivotX = 20, // Default Guess: Hole is near left (hilt)
    pivotY = 50  // Default Guess: Hole is centered vertically
}: TransparentSpinnerProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        const img = new Image();
        img.src = src;
        img.crossOrigin = "Anonymous"; // If needed
        img.onload = () => {
            const canvas = canvasRef.current;
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            // Set Resolution
            canvas.width = img.width;
            canvas.height = img.height;

            // Draw original
            ctx.drawImage(img, 0, 0);

            // Get Data
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;

            // Chroma Key: Remove Black Background
            // Threshold: If R, G, and B are all low, set Alpha to 0.
            const threshold = 40; // Strict black/dark grey removal

            for (let i = 0; i < data.length; i += 4) {
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];
                // If pixel is dark
                if (r < threshold && g < threshold && b < threshold) {
                    data[i + 3] = 0; // Alpha = 0 (Transparent)
                }
            }

            // Put modified data back
            ctx.putImageData(imageData, 0, 0);
            setLoaded(true);
        };
    }, [src]);

    return (
        <div style={{
            width: width,
            height: 'auto',
            position: 'absolute',
            top: 0, left: 0,
            // Pivot Logic:
            // We want the Pivot Point (pivotX%, pivotY%) to be at the origin (0,0) of the container.
            // So we translate the container by -pivotX%, -pivotY%.
            transform: `translate(-${pivotX}%, -${pivotY}%)`,
            // Visual enhancements for the resulting cutout
            filter: 'drop-shadow(2px 4px 6px rgba(0,0,0,0.8))'
        }}>
            <canvas
                ref={canvasRef}
                style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block'
                }}
            />
        </div>
    );
}
