"use client";
import { useEffect, useState } from 'react';

interface HistoryItem {
    id: string;
    date: string;
    winner: string;
    participants: string[];
}

export default function HistoryPage() {
    const [history, setHistory] = useState<HistoryItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/raffle/history')
            .then(res => res.json())
            .then(data => {
                setHistory(data.history);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{ marginBottom: '2rem', textAlign: 'center' }}>The Chronicles</h1>

            {loading ? (
                <p style={{ textAlign: 'center' }}>Consulting the archives...</p>
            ) : (
                <div className="card">
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid #444' }}>
                                <th style={{ padding: '1rem', color: 'var(--accent-gold)' }}>Time</th>
                                <th style={{ padding: '1rem', color: 'var(--accent-gold)' }}>Chosen One</th>
                                <th style={{ padding: '1rem', color: 'var(--accent-gold)' }}>Witnesses</th>
                            </tr>
                        </thead>
                        <tbody>
                            {history.map(item => (
                                <tr key={item.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                    <td style={{ padding: '1rem', color: '#888' }}>
                                        {new Date(item.date).toLocaleString()}
                                    </td>
                                    <td style={{ padding: '1rem', fontWeight: 'bold', color: 'var(--accent-purple)' }}>
                                        {item.winner}
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        {item.participants.length} Souls
                                    </td>
                                </tr>
                            ))}
                            {history.length === 0 && (
                                <tr>
                                    <td colSpan={3} style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>
                                        The pages are blank.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
