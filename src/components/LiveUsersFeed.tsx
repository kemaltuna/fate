"use client";

import { useEffect, useState } from 'react';
import { MOCK_NAMES, MOCK_RESULTS } from '@/data/mockData';
import { motion, AnimatePresence } from 'framer-motion';

interface FeedItem {
    id: string;
    name: string;
    result: string;
    type: string;
    time: string;
}

interface LiveUsersFeedProps {
    onWinner?: string | null; // When this changes, add to feed
}

export default function LiveUsersFeed({ onWinner }: LiveUsersFeedProps) {
    const [feed, setFeed] = useState<FeedItem[]>([]);

    useEffect(() => {
        // Initial population
        const initialItems = Array.from({ length: 5 }).map(() => generateRandomItem());
        setFeed(initialItems);

        const interval = setInterval(() => {
            addItem();
        }, 3500); // Add new item every 3.5 seconds

        return () => clearInterval(interval);
    }, []);

    // Watch for real winners
    useEffect(() => {
        if (onWinner) {
            const realWinnerItem: FeedItem = {
                id: Math.random().toString(36).substr(2, 9),
                name: onWinner,
                result: 'Won',
                type: 'win',
                time: 'Just now'
            };
            setFeed(prev => [realWinnerItem, ...prev].slice(0, 8));
        }
    }, [onWinner]);

    const generateRandomItem = (): FeedItem => {
        const name = MOCK_NAMES[Math.floor(Math.random() * MOCK_NAMES.length)];
        const resultObj = MOCK_RESULTS[Math.floor(Math.random() * MOCK_RESULTS.length)];
        return {
            id: Math.random().toString(36).substr(2, 9),
            name,
            result: resultObj.text,
            type: resultObj.type,
            time: 'Just now'
        };
    };

    const addItem = () => {
        setFeed(prev => {
            const newItem = generateRandomItem();
            // Keep only last 8 items
            const newFeed = [newItem, ...prev].slice(0, 8);
            return newFeed;
        });
    };

    const getTypeColor = (type: string) => {
        switch (type) {
            case 'win': return '#4caf50';
            case 'jackpot': return '#ffd700';
            case 'loss': return '#ef5350';
            case 'bonus': return '#29b6f6';
            default: return '#ccc';
        }
    };

    return (
        <div style={{
            width: '100%',
            maxWidth: '800px',
            margin: '0 auto',
            background: 'rgba(0,0,0,0.4)',
            border: '1px solid #333',
            borderRadius: '12px',
            overflow: 'hidden',
            padding: '1rem',
        }}>
            <h3 style={{
                margin: '0 0 1rem 0',
                fontSize: '1.1rem',
                color: '#aaa',
                borderBottom: '1px solid #333',
                paddingBottom: '0.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
            }}>
                <span style={{ display: 'block', width: '8px', height: '8px', background: '#44c95b', borderRadius: '50%', boxShadow: '0 0 5px #44c95b' }}></span>
                Live Activity
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <AnimatePresence initial={false}>
                    {feed.map((item) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, height: 0, y: -20 }}
                            animate={{ opacity: 1, height: 'auto', y: 0 }}
                            transition={{ duration: 0.4 }}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '0.5rem 1rem',
                                background: 'rgba(255,255,255,0.03)',
                                borderRadius: '8px',
                                borderLeft: `4px solid ${getTypeColor(item.type)}`
                            }}
                        >
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <span style={{ fontWeight: 'bold', color: '#e0e0e0', fontSize: '0.95rem' }}>{item.name}</span>
                                <span style={{ color: getTypeColor(item.type), fontSize: '0.9rem' }}>{item.result}</span>
                            </div>
                            <span style={{ fontSize: '0.8rem', color: '#666' }}>{item.time}</span>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
}
