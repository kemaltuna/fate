"use client";
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Navbar() {
    const [user, setUser] = useState<any>(null);
    const router = useRouter();

    useEffect(() => {
        const stored = localStorage.getItem('dnd_user');
        if (stored) {
            setUser(JSON.parse(stored));
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('dnd_user');
        setUser(null);
        router.push('/auth/login');
        router.refresh(); // Force refresh to update any server components if needed
    };

    return (
        <nav style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1.2rem 2rem',
            background: 'rgba(10, 10, 12, 0.8)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid rgba(191, 149, 63, 0.2)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
            position: 'sticky',
            top: 0,
            zIndex: 100
        }}>
            <div style={{
                fontSize: '1.8rem',
                fontWeight: 'bold',
                background: 'var(--gold-gradient)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontFamily: 'var(--font-fantasy)',
                letterSpacing: '2px',
                textShadow: '0 2px 10px rgba(0,0,0,0.3)'
            }}>
                <Link href="/">🔮 FATE'S DECREE</Link>
            </div>

            <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                <Link href="/" className="nav-link">The Circle</Link>
                <Link href="/history" className="nav-link">Chronicles</Link>

                {user ? (
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', background: 'rgba(255,255,255,0.03)', padding: '0.4rem 1rem', borderRadius: '50px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <span style={{ color: user.role === 'MASTER' ? '#a78bfa' : '#a0a0a0', fontSize: '0.9rem', fontWeight: 600 }}>
                            {user.name} {user.role === 'MASTER' && '⚡'}
                        </span>
                        <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', fontSize: '1.2rem', transition: 'color 0.2s' }} title="Logout">
                            ⏻
                        </button>
                    </div>
                ) : (
                    <Link href="/auth/login" className="btn" style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem' }}>Enter Guild</Link>
                )}
            </div>

            <style jsx>{`
        .nav-link {
          color: var(--text-secondary);
          font-weight: 500;
          font-family: var(--font-body);
          text-transform: uppercase;
          letter-spacing: 1px;
          font-size: 0.85rem;
          position: relative;
          padding: 0.5rem 0;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 1px;
          bottom: 0;
          left: 0;
          background: var(--gold-text);
          transition: width 0.3s ease;
        }
        .nav-link:hover {
          color: var(--gold-text);
          text-shadow: 0 0 8px rgba(180, 130, 40, 0.4);
        }
        .nav-link:hover::after {
          width: 100%;
        }
      `}</style>
        </nav>
    );
}
