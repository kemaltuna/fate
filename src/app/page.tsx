"use client";
import { useState } from 'react';
import GodModeConsole from '@/components/GodModeConsole';
import WheelOfFortune from '@/components/raffle/WheelOfFortune';
import LiveUsersFeed from '@/components/LiveUsersFeed';

export default function Home() {
  const [participantsText, setParticipantsText] = useState('');
  const [isRolling, setIsRolling] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);
  const [displayWinner, setDisplayWinner] = useState<string | null>(null); // For feed display only

  const handleRoll = async () => {
    const list = participantsText.split('\n').map(s => s.trim()).filter(s => s.length > 0);
    if (list.length < 2) {
      alert("The wheel requires at least two souls.");
      return;
    }

    setIsRolling(true);
    setWinner(null);
    setDisplayWinner(null); // Clear previous display winner

    // 1. Determine Fate silently
    let finalWinner = '';
    try {
      const res = await fetch('/api/raffle/roll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ participants: list })
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      finalWinner = data.winner;
    } catch (e) {
      alert("The spirits are silent (Network Error).");
      setIsRolling(false);
      return;
    }

    // 2. Animate
    // Set the winner immediately. The Wheel component watches this prop.
    // When it receives a winner + isRolling=true, it spins to that winner.
    setWinner(finalWinner);

    // 3. Add to feed AFTER animation completes (6 seconds)
    setTimeout(() => {
      setDisplayWinner(finalWinner);
    }, 6000);

    // We keep isRolling true until the animation is roughly done (8s), then reset.
    // This disables the button during the spin.
    setTimeout(() => {
      setIsRolling(false);
    }, 8000);
  };

  const getParticipantsList = () => participantsText.split('\n').map(s => s.trim()).filter(s => s.length > 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3rem', marginTop: '2rem' }}>

      <div style={{ textAlign: 'center', maxWidth: '800px' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>The Wheel of Fate</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          Inscribe the names. Spin the wheel. Summon the outcome.
        </p>
      </div>

      {/* LAYOUT CONTAINER */}
      <div style={{ display: 'flex', flexDirection: 'column', width: '100%', maxWidth: '1000px', gap: '2rem' }}>

        {/* TOP SECTION: INPUT */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          background: 'rgba(0,0,0,0.6)',
          padding: '1.5rem',
          borderRadius: '12px',
          border: '1px solid #333'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>📜 Inscription of Names</span>
              <span style={{ fontSize: '0.9rem', color: '#888', fontWeight: 'normal' }}>
                ({getParticipantsList().length} Souls)
              </span>
            </h3>
          </div>

          <textarea
            value={participantsText}
            onChange={(e) => setParticipantsText(e.target.value)}
            placeholder="Enter names here... (One per line)"
            style={{
              width: '100%',
              background: 'rgba(0,0,0,0.3)',
              border: '1px solid #444',
              color: '#e0c080',
              fontSize: '1rem',
              lineHeight: '1.6',
              resize: 'vertical',
              minHeight: '100px',
              maxHeight: '200px',
              padding: '1rem',
              fontFamily: 'monospace',
              borderRadius: '8px'
            }}
          />
        </div>

        {/* BOTTOM SECTION: DISPLAY AREA (THE STAGE) */}
        <div className="card" style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
          width: '100%',
          height: '800px',
          background: 'rgba(0, 0, 0, 0)',
          border: 'none',
          boxShadow: 'none'
        }}>

          <WheelOfFortune
            participants={getParticipantsList()}
            winner={winner}
            isRolling={isRolling}
          />

          <div style={{ marginTop: '1rem', zIndex: 2 }}>
            <button
              onClick={handleRoll}
              disabled={isRolling}
              className="btn btn-primary"
              style={{
                fontSize: '1.2rem',
                padding: '1rem 4rem',
                opacity: isRolling ? 0.8 : 1
              }}
            >
              {isRolling ? 'SPINNING...' : 'SPIN THE WHEEL'}
            </button>
          </div>
        </div>

      </div>

      <LiveUsersFeed onWinner={displayWinner} />
      <GodModeConsole />
    </div>
  );
}
