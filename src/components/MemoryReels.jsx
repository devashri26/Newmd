import React, { useState } from 'react';

const MemoryReels = ({ isPlayingMusic, onToggleMusic }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlying, setIsFlying] = useState(false);

  const videos = [
    {
      id: 'reel-1',
      src: '/takeout/20250527_152645-CINEMATIC.mp4',
      label: 'Cinematic Reel I — Togetherness'
    },
    {
      id: 'reel-2',
      src: '/takeout/20250527_152725-CINEMATIC.mp4',
      label: 'Cinematic Reel II — Laughter'
    },
    {
      id: 'reel-3',
      src: '/takeout/20250527_152806-CINEMATIC.mp4',
      label: 'Cinematic Reel III — Family Sunshine'
    },
    {
      id: 'reel-4',
      src: '/takeout/20250727_162652.mp4',
      label: 'Summer Breeze Vacation Reels'
    },
    {
      id: 'reel-5',
      src: '/takeout/MOVIE.mp4',
      label: 'Nostalgic Chronicles — Our Journey'
    }
  ];

  // Glide to the next video card
  const handleNextVideo = () => {
    if (isFlying) return;

    // Automatically trigger Acoustic Soft Harmony song on video deck swipes!
    if (!isPlayingMusic && onToggleMusic) {
      onToggleMusic(true, '/music2.m4a');
    }

    // Proactively pause the currently playing video before it moves away!
    const activeVideo = document.getElementById(`film-video-${currentIndex}`);
    if (activeVideo) {
      activeVideo.pause();
    }

    setIsFlying(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % videos.length);
      setIsFlying(false);
    }, 400); // matches the 400ms transition delay
  };

  // Helper to calculate card layout details based on its depth in the stack
  const getCardStyle = (index) => {
    const position = (index - currentIndex + videos.length) % videos.length;
    
    // Top card (interactive)
    if (position === 0) {
      return {
        zIndex: 10,
        transform: 'translateY(0) scale(1) rotate(1deg)',
        opacity: 1,
        pointerEvents: 'auto'
      };
    }
    
    // First card down
    if (position === 1) {
      return {
        zIndex: 9,
        transform: 'translateY(12px) scale(0.96) rotate(-2deg)',
        opacity: 0.95,
        pointerEvents: 'none'
      };
    }
    
    // Second card down
    if (position === 2) {
      return {
        zIndex: 8,
        transform: 'translateY(24px) scale(0.92) rotate(1.5deg)',
        opacity: 0.85,
        pointerEvents: 'none'
      };
    }

    // Third card down
    if (position === 3) {
      return {
        zIndex: 7,
        transform: 'translateY(36px) scale(0.88) rotate(-1deg)',
        opacity: 0.7,
        pointerEvents: 'none'
      };
    }
    
    // Deeper stacked cards
    return {
      zIndex: 5,
      transform: 'translateY(40px) scale(0.85) rotate(0deg)',
      opacity: 0,
      pointerEvents: 'none'
    };
  };

  return (
    <section id="reels" style={{ minHeight: '80svh' }}>
      <h2 className="section-title">Memory Reels</h2>
      <p style={{
        textAlign: 'center',
        maxWidth: '550px',
        margin: '-30px auto 40px auto',
        color: 'var(--text-secondary)'
      }}>
        Physical memories captured in motion. Click the video card to play, or swipe to browse our vintage filmstrip stack.
      </p>

      <div className="reels-stack-container">
        <div className="reels-deck">
          {videos.map((vid, index) => {
            const isTop = (index - currentIndex + videos.length) % videos.length === 0;
            const style = getCardStyle(index);
            const classes = `stacked-reel-card ${isTop && isFlying ? 'fly-out-reel' : ''}`;
            
            return (
              <div
                key={index}
                className={classes}
                style={style}
              >
                {/* Vintage perforated filmstrip header */}
                <div className="filmstrip-sprocket-edge">
                  <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
                </div>

                <div className="reel-video-wrapper">
                  <video 
                    id={`film-video-${index}`}
                    src={vid.src} 
                    className="reel-video" 
                    controls 
                    preload="metadata"
                    controlsList="nodownload"
                    onError={(e) => {
                      if (vid.src !== '/takeout/MOVIE.mp4') {
                        e.target.src = '/takeout/MOVIE.mp4';
                      }
                    }}
                  />
                </div>
                <div className="reel-label">{vid.label}</div>

                {/* Perforated filmstrip footer */}
                <div className="filmstrip-sprocket-edge filmstrip-bottom">
                  <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Deck swipe controller */}
        <div className="reels-deck-controls">
          <button className="reels-deck-btn" onClick={handleNextVideo}>
            Next Reel ➔
          </button>
        </div>
      </div>

      {/* Embedding Custom CSS rules for Reels Stack */}
      <style dangerouslySetInnerHTML={{__html: `
        .reels-stack-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          position: relative;
          width: 100%;
          height: 480px;
        }

        .reels-deck {
          position: relative;
          width: 440px;
          height: 340px;
          max-width: 100%;
        }

        .stacked-reel-card {
          position: absolute;
          inset: 0;
          background: #111111;
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.5), 0 5px 15px rgba(0, 0, 0, 0.3);
          border-radius: 6px;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          transform-origin: bottom center;
          transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.4s ease, z-index 0.4s ease;
        }

        /* Filmstrip Sprocket styling */
        .filmstrip-sprocket-edge {
          background: #222;
          height: 24px;
          display: flex;
          justify-content: space-around;
          align-items: center;
          padding: 0 10px;
          border-bottom: 2px dashed #000;
        }

        .filmstrip-bottom {
          border-bottom: none;
          border-top: 2px dashed #000;
        }

        .filmstrip-sprocket-edge span {
          width: 16px;
          height: 8px;
          background: #000;
          border-radius: 2px;
          display: block;
        }

        .reel-video-wrapper {
          flex: 1;
          background: #000;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .reel-video {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .reel-label {
          color: #fff;
          font-family: var(--font-sans);
          text-align: center;
          padding: 8px 10px;
          font-size: 0.85rem;
          letter-spacing: 0.05em;
          background: #111;
          opacity: 0.9;
        }

        .stacked-reel-card.fly-out-reel {
          animation: reelCardFlyOut 0.4s cubic-bezier(0.25, 0.8, 0.25, 1) forwards;
        }

        @keyframes reelCardFlyOut {
          0% {
            transform: translateY(0) scale(1) rotate(1deg);
            opacity: 1;
            z-index: 10;
          }
          50% {
            transform: translate(-380px, -20px) rotate(-15deg);
            opacity: 0.8;
            z-index: 10;
          }
          100% {
            transform: translateY(40px) scale(0.85) rotate(0deg);
            opacity: 0;
            z-index: 1;
          }
        }

        .reels-deck-controls {
          display: flex;
          justify-content: center;
          margin-top: 30px;
        }

        .reels-deck-btn {
          padding: 10px 24px;
          border-radius: 30px;
          font-family: var(--font-sans);
          font-weight: 600;
          font-size: 0.8rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          transition: all 0.3s;
          box-shadow: var(--shadow-sm);
          background: var(--bg-glass);
          border: 1px solid var(--border-color);
          color: var(--accent-burgundy);
          cursor: pointer;
        }

        .reels-deck-btn:hover {
          transform: translateY(-2px);
          background: var(--accent-burgundy);
          color: #fff;
          border-color: var(--accent-burgundy);
          box-shadow: var(--shadow-lg);
        }

        @media (max-width: 480px) {
          .reels-deck {
            width: 300px;
            height: 250px;
          }
          .filmstrip-sprocket-edge span:nth-child(even) {
            display: none;
          }
        }
      `}} />
    </section>
  );
};

export default MemoryReels;
