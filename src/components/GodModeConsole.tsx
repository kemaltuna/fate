"use client";
import { useState, useEffect } from 'react';

export default function GodModeConsole() {
    const [isOpen, setIsOpen] = useState(false);
    const [command, setCommand] = useState('');
    const [status, setStatus] = useState('');
    const [isMaster, setIsMaster] = useState(false);
    const [userEmail, setUserEmail] = useState('');

    useEffect(() => {
        const stored = localStorage.getItem('dnd_user');
        if (stored) {
            const u = JSON.parse(stored);
            if (u.role === 'MASTER') {
                setIsMaster(true);
                setUserEmail(u.email);
            }
        }
    }, []);

    if (!isMaster) return null;

    const executeCommand = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!command.trim()) return;

        setStatus('Casting spell...');
        try {
            const res = await fetch('/api/admin/rig', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userEmail, command })
            });
            const data = await res.json();
            if (data.success) {
                setStatus(`✨ ${data.message} ✨`);
                setCommand('');
                setTimeout(() => setStatus(''), 3000);
            } else {
                setStatus(`❌ ${data.message}`);
            }
        } catch (err) {
            setStatus('❌ Spell failed (Network Error)');
        }
    };

    return (
        <div style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            zIndex: 1000
        }}>
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    style={{
                        background: '#6b2cf5',
                        border: '2px solid #c6a87c',
                        borderRadius: '50%',
                        width: '50px',
                        height: '50px',
                        fontSize: '1.5rem',
                        cursor: 'pointer',
                        boxShadow: '0 0 10px #6b2cf5'
                    }}
                >
                    🔮
                </button>
            )}

            {isOpen && (
                <div className="card" style={{ width: '300px', padding: '1rem', border: '2px solid var(--accent-purple)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <h4 style={{ margin: 0 }}>Fate Weaver</h4>
                        <button onClick={() => setIsOpen(false)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>✖</button>
                    </div>
                    <form onSubmit={executeCommand}>
                        <input
                            type="text"
                            placeholder='e.g., "Ahmet wins"'
                            value={command}
                            onChange={(e) => setCommand(e.target.value)}
                            style={{ marginBottom: '0.5rem', fontFamily: 'monospace' }}
                        />
                        <button type="submit" className="btn" style={{ width: '100%', fontSize: '0.8rem', padding: '0.5rem' }}>
                            Weave Fate
                        </button>
                    </form>
                    {status && <div style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'cyan', textAlign: 'center' }}>{status}</div>}
                </div>
            )}
        </div>
    );
}
