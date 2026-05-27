import React, { useState } from 'react';

const ScrapbookGallery = ({ isPlayingMusic, onToggleMusic }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlying, setIsFlying] = useState(false);
  const [activePhoto, setActivePhoto] = useState(null);

  const photos = [
    {
      src: '/takeout/20241227_152019.jpg',
      caption: 'Warm Family Dinners',
      desc: 'The dinner table where stories are shared, bickers are resolved, and laughter always echoes.'
    },
    {
      src: '/takeout/20250131_110239.jpg',
      caption: 'Mom’s Sparkling Smile',
      desc: 'The heart and warmth of our home. Her smile makes everything better.'
    },
    {
      src: '/takeout/20250527_083752.jpg',
      caption: 'Quiet Sunset Walks',
      desc: 'Walking hand in hand through 21 beautiful years of matching steps.'
    },
    {
      src: '/takeout/20250727_175617.jpg',
      caption: 'Sibling Joy',
      desc: 'Devashri and Devashish, proud to be born from your unconditional love.'
    },
    {
      src: '/takeout/20250907_145947.jpg',
      caption: 'Pure Laughter',
      desc: 'Nostalgic family moments that prove home isn’t a place, it’s a feeling.'
    },
    {
      src: '/takeout/20251021_194308.jpg',
      caption: 'Togetherness',
      desc: 'Celebrating small achievements and grand milestones as one team.'
    },
    {
      src: '/takeout/20251225_125338.jpg',
      caption: 'Festive Cheer',
      desc: 'Lighting up the winter with warm tea, soft sweaters, and cozy family gossip.'
    },
    {
      src: '/takeout/20260308_083319.jpg',
      caption: 'Sunday Mornings',
      desc: 'Relaxed lazy mornings, tea cups clinking, and planning the next vacation.'
    }
  ];

  // Cycles the card stack by triggering fly-out
  const handleNextCard = () => {
    if (isFlying) return;

    // Automatically trigger Acoustic Soft Harmony song on user swiping interaction!
    if (!isPlayingMusic && onToggleMusic) {
      onToggleMusic(true, '/music2.m4a');
    }

    setIsFlying(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % photos.length);
      setIsFlying(false);
    }, 400);
  };

  const handleViewLarge = () => {
    // Automatically trigger Acoustic Soft Harmony song on lightbox opening!
    if (!isPlayingMusic && onToggleMusic) {
      onToggleMusic(true, '/music2.m4a');
    }
    setActivePhoto(photos[currentIndex]);
  };

  const getCardStyle = (index) => {
    const position = (index - currentIndex + photos.length) % photos.length;
    
    if (position === 0) {
      return {
        zIndex: 10,
        transform: 'translateY(0) scale(1) rotate(-1deg)',
        opacity: 1,
        pointerEvents: 'auto'
      };
    }
    
    if (position === 1) {
      return {
        zIndex: 9,
        transform: 'translateY(12px) scale(0.96) rotate(2deg)',
        opacity: 0.95,
        pointerEvents: 'none'
      };
    }
    
    if (position === 2) {
      return {
        zIndex: 8,
        transform: 'translateY(24px) scale(0.92) rotate(-1.5deg)',
        opacity: 0.85,
        pointerEvents: 'none'
      };
    }

    if (position === 3) {
      return {
        zIndex: 7,
        transform: 'translateY(36px) scale(0.88) rotate(1deg)',
        opacity: 0.7,
        pointerEvents: 'none'
      };
    }
    
    return {
      zIndex: 5,
      transform: 'translateY(40px) scale(0.85) rotate(0deg)',
      opacity: 0,
      pointerEvents: 'none'
    };
  };

  const currentPhoto = photos[currentIndex];

  return (
    <section id="gallery">
      <h2 className="section-title">Our Scrapbook</h2>
      <p style={{
        textAlign: 'center',
        maxWidth: '550px',
        margin: '-30px auto 40px auto',
        color: 'var(--text-secondary)'
      }}>
        A cozy physical stack of memories. Click the top card or use the controllers below to glide to the next photo.
      </p>

      <div className="gallery-stack-container">
        <div className="polaroid-deck">
          {photos.map((photo, index) => {
            const isTop = (index - currentIndex + photos.length) % photos.length === 0;
            const style = getCardStyle(index);
            const classes = `stacked-card ${isTop && isFlying ? 'fly-out' : ''}`;
            
            return (
              <div
                key={index}
                className={classes}
                style={style}
                onClick={isTop ? handleNextCard : undefined}
              >
                <div className="polaroid-img-wrapper">
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className="polaroid-img"
                    onError={(e) => { e.target.src = '/takeout/IMG20251206121938.jpg'; }}
                  />
                </div>
                <div className="polaroid-caption">{photo.caption}</div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Controls for stack navigation */}
        <div className="deck-controls">
          <button className="deck-btn" onClick={handleViewLarge}>
            View Large 🔍
          </button>
          <button className="deck-btn" onClick={handleNextCard}>
            Next Memory ➔
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div className="lightbox-overlay" onClick={() => setActivePhoto(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setActivePhoto(null)}>
              ✕
            </button>
            <img
              src={activePhoto.src}
              alt={activePhoto.caption}
              className="lightbox-img"
            />
            <div className="lightbox-caption">{activePhoto.caption}</div>
            <p style={{
              color: '#d2bda0',
              fontFamily: 'var(--font-sans)',
              fontSize: '1rem',
              textAlign: 'center',
              marginTop: '10px',
              maxWidth: '600px'
            }}>
              {activePhoto.desc}
            </p>
          </div>
        </div>
      )}

      {/* Embedding Custom CSS rules for Deck Mechanics */}
      <style dangerouslySetInnerHTML={{__html: `
        .gallery-stack-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          position: relative;
          width: 100%;
          height: 500px;
        }

        .polaroid-deck {
          position: relative;
          width: 320px;
          height: 380px;
        }

        .stacked-card {
          position: absolute;
          inset: 0;
          background: #ffffff;
          padding: 16px 16px 36px 16px;
          box-shadow: 0 15px 35px rgba(110, 28, 40, 0.08), 0 3px 6px rgba(0,0,0,0.03);
          border: 1px solid rgba(0, 0, 0, 0.03);
          border-radius: 4px;
          display: flex;
          flex-direction: column;
          cursor: pointer;
          transform-origin: bottom center;
          transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.4s ease, z-index 0.4s ease;
        }

        /* Physical Tape styling */
        .stacked-card::before {
          content: '';
          position: absolute;
          top: -12px;
          left: 50%;
          width: 70px;
          height: 24px;
          background: rgba(220, 200, 180, 0.3);
          backdrop-filter: blur(2px);
          transform: translateX(-50%) rotate(-3deg);
          box-shadow: 0 2px 5px rgba(0, 0, 0, 0.02);
          border-left: 1px solid rgba(0,0,0,0.03);
          border-right: 1px solid rgba(0,0,0,0.03);
          z-index: 2;
        }

        .stacked-card.fly-out {
          animation: cardFlyOut 0.4s cubic-bezier(0.25, 0.8, 0.25, 1) forwards;
        }

        @keyframes cardFlyOut {
          0% {
            transform: translateY(0) scale(1) rotate(-1deg);
            opacity: 1;
            z-index: 10;
          }
          50% {
            transform: translate(320px, -20px) rotate(15deg);
            opacity: 0.8;
            z-index: 10;
          }
          100% {
            transform: translateY(40px) scale(0.85) rotate(0deg);
            opacity: 0;
            z-index: 1;
          }
        }

        .deck-controls {
          display: flex;
          gap: 16px;
          margin-top: 30px;
        }

        .deck-btn {
          padding: 10px 22px;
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

        .deck-btn:hover {
          transform: translateY(-2px);
          background: var(--accent-burgundy);
          color: #fff;
          border-color: var(--accent-burgundy);
          box-shadow: var(--shadow-md);
        }
      `}} />
    </section>
  );
};

export default ScrapbookGallery;
