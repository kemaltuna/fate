"use client";
import { useEffect, useRef, useState } from 'react';

interface TransparentWheelProps {
    size: number;
}

export default function TransparentWheel({ size }: TransparentWheelProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [processedImage, setProcessedImage] = useState<string>('');

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.src = '/assets/realistic-wheel.png';

        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);

            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;

            // Remove black/dark background (chroma key for black)
            for (let i = 0; i < data.length; i += 4) {
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];

                // If pixel is very dark (close to black), make it transparent
                const brightness = (r + g + b) / 3;
                if (brightness < 30) { // Threshold for "black"
                    data[i + 3] = 0; // Set alpha to 0 (transparent)
                }
            }

            ctx.putImageData(imageData, 0, 0);
            setProcessedImage(canvas.toDataURL('image/png'));
        };
    }, []);

    return (
        <>
            <canvas ref={canvasRef} style={{ display: 'none' }} />
            {processedImage && (
                <div
                    style={{
                        width: `${size}px`,
                        height: `${size}px`,
                        backgroundImage: `url(${processedImage})`,
                        backgroundSize: 'contain',
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'center',
                    }}
                />
            )}
        </>
    );
}
