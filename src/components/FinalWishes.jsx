import React, { useState } from 'react';

const FinalWishes = () => {
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleBlowCandles = () => {
    setCandlesBlown(true);
    setShowConfetti(true);

    // 1. Synthesize a happy celebration chime using Web Audio API!
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 major chord arpeggio
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime + idx * 0.1);
        
        gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime + idx * 0.1);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + idx * 0.1 + 0.6);
        
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        osc.start(audioCtx.currentTime + idx * 0.1);
        osc.stop(audioCtx.currentTime + idx * 0.1 + 0.6);
      });
    } catch (e) {
      console.log('Audio Context error');
    }
  };

  return (
    <section id="wishes" style={{ minHeight: '80svh', background: 'radial-gradient(circle at bottom, var(--bg-secondary) 0%, transparent 60%)' }}>
      <h2 className="section-title">Final Wishes</h2>
      
      <div className="wishes-card glass-panel">
        <p className="wishes-text">
          "To the couple who taught us that true love is built on patience, small compromises, sharing laughter, and holding hands through everything. May your next 21 years be even more magical, healthy, and full of beautiful sunsets."
        </p>

        {/* Interactive Anniversary Cake */}
        <div className="cake-area">
          <div className={`cake-icon ${candlesBlown ? 'candle-blown' : ''}`}>
            {!candlesBlown && <span className="candle-flame"></span>}
            🎂
          </div>
          
          <button 
            className="blow-btn" 
            onClick={handleBlowCandles}
            disabled={candlesBlown}
            style={{
              opacity: candlesBlown ? 0.7 : 1,
              cursor: candlesBlown ? 'default' : 'pointer'
            }}
          >
            {candlesBlown ? 'Wishes Blown! 🎉' : 'Blow Candles & Make a Wish ❤️'}
          </button>
        </div>

        {/* Celebratory message and signatures */}
        {candlesBlown && (
          <div style={{
            marginTop: '30px',
            animation: 'zoomIn 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
            color: 'var(--accent-burgundy)'
          }}>
            <h3 style={{ fontFamily: 'var(--font-cursive)', fontSize: '2.5rem', marginBottom: '8px' }}>
              Happy 21st Anniversary, Mom & Dad!
            </h3>
            <p style={{ fontFamily: 'var(--font-sans)', fontWeight: '600', letterSpacing: '0.05em' }}>
              With all our hearts, Devashri & Devashish
            </p>
          </div>
        )}
      </div>

      {/* Programmatic Confetti Effect overlay */}
      {showConfetti && (
        <div className="confetti-overlay" style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
          zIndex: 100
        }}>
          {Array.from({ length: 50 }).map((_, i) => {
            const randomX = Math.random() * 100;
            const randomColor = ['#ffccd5', '#d4af37', '#ff8b3d', '#a83d4c', '#6e1c28'][i % 5];
            const randomDelay = Math.random() * 2;
            const randomSize = Math.random() * 8 + 6;
            return (
              <span
                key={i}
                style={{
                  position: 'absolute',
                  bottom: '30%',
                  left: `${randomX}%`,
                  width: `${randomSize}px`,
                  height: `${randomSize * 1.5}px`,
                  backgroundColor: randomColor,
                  borderRadius: '50% 50% 0 0',
                  opacity: 0.85,
                  transform: `rotate(${Math.random() * 360}deg)`,
                  animation: `explode 2.5s cubic-bezier(0.1, 0.8, 0.3, 1) forwards`,
                  animationDelay: `${randomDelay}s`
                }}
              />
            );
          })}
        </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes explode {
          0% {
            transform: translateY(0) scale(1) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(-400px) translateX(var(--drift, 50px)) scale(0.4) rotate(720deg);
            opacity: 0;
          }
        }
      `}} />
    </section>
  );
};

export default FinalWishes;
