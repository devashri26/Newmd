import React, { useState } from 'react';

const CameraRollStrip = ({ isPlayingMusic, onToggleMusic }) => {
  const [activePhoto, setActivePhoto] = useState(null);

  const rollPhotos = [
    {
      src: '/takeout/20241101_172118.jpg',
      frame: '21 • 01',
      caption: 'Quiet Morning Blessings'
    },
    {
      src: '/takeout/20241101_172125.jpg',
      frame: '21 • 02',
      caption: 'Generations of Smiles'
    },
    {
      src: '/takeout/20241101_172241.jpg',
      frame: '21 • 03',
      caption: 'Mom’s Warm Kitchen Hugs'
    },
    {
      src: '/takeout/20241227_151923.jpg',
      frame: '21 • 04',
      caption: 'The Cozy Winter Tea Cups'
    },
    {
      src: '/takeout/20250130_081731.jpg',
      frame: '21 • 05',
      caption: 'Whispering Sweet Nothings'
    },
    {
      src: '/takeout/20250131_110220.jpg',
      frame: '21 • 06',
      caption: 'Mom & Dad’s Sparkle'
    },
    {
      src: '/takeout/20250527_083841.jpg',
      frame: '21 • 07',
      caption: 'Walks Down Memory Lane'
    },
    {
      src: '/takeout/20250727_175736.jpg',
      frame: '21 • 08',
      caption: 'Nostalgic Sunsets'
    },
    {
      src: '/takeout/20250901_183701.jpg',
      frame: '21 • 09',
      caption: 'Sunday Morning Tea Gossip'
    },
    {
      src: '/takeout/20251021_192910.jpg',
      frame: '21 • 10',
      caption: 'Sparkling Holiday Lights'
    }
  ];

  const handleFrameClick = (photo) => {
    // Automatically trigger Acoustic Soft Harmony song on click!
    if (!isPlayingMusic && onToggleMusic) {
      onToggleMusic(true, '/music2.m4a');
    }
    setActivePhoto(photo);
  };

  return (
    <div className="camera-roll-section">
      <h3 className="camera-roll-title">Vintage Camera Roll</h3>
      <p style={{
        textAlign: 'center',
        maxWidth: '500px',
        margin: '-20px auto 35px auto',
        color: '#bda0a6',
        fontSize: '0.9rem'
      }}>
        An old strip of undeveloped camera film capturing private daily memories. Scroll horizontally and hover to develop them in full color.
      </p>

      {/* Perforated Film Roll Strip */}
      <div className="film-strip-container">
        {rollPhotos.map((photo, idx) => (
          <div 
            key={idx} 
            className="film-frame"
            onClick={() => handleFrameClick(photo)}
          >
            {/* Top Sprocket holes */}
            <div className="film-sprocket-holes top">
              <span></span><span></span><span></span><span></span>
            </div>

            <img 
              src={photo.src} 
              alt={photo.caption} 
              className="film-frame-img"
              loading="lazy"
              onError={(e) => { e.target.src = '/takeout/IMG20251206121929.jpg'; }}
            />
            <div className="film-frame-number">{photo.frame}</div>

            {/* Bottom Sprocket holes */}
            <div className="film-sprocket-holes bottom">
              <span></span><span></span><span></span><span></span>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Zoom Overlay */}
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
              style={{ objectFit: 'contain', maxHeight: '75svh' }}
            />
            <div className="lightbox-caption">{activePhoto.caption}</div>
          </div>
        </div>
      )}

      {/* Embedded CSS rules for Vintage Camera Roll */}
      <style dangerouslySetInnerHTML={{__html: `
        .camera-roll-section {
          padding: 80px 0;
          width: 100%;
          background: #130c0d;
          overflow: hidden;
          position: relative;
          box-shadow: inset 0 25px 50px rgba(0,0,0,0.9), inset 0 -25px 50px rgba(0,0,0,0.9);
          border-top: 1px solid rgba(255,255,255,0.05);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }

        .camera-roll-title {
          color: #faedf0;
          text-align: center;
          font-family: var(--font-serif);
          font-size: 2.2rem;
          margin-bottom: 25px;
        }

        .camera-roll-title::after {
          content: '🎞️';
          display: block;
          font-size: 1.1rem;
          color: var(--accent-gold);
          margin-top: 6px;
        }

        .film-strip-container {
          width: 100%;
          overflow-x: auto;
          display: flex;
          gap: 15px;
          padding: 40px 30px;
          background: #0d0809;
          border-top: 15px dashed #201516;
          border-bottom: 15px dashed #201516;
          scrollbar-width: thin;
          scrollbar-color: var(--accent-gold) #0d0809;
          box-sizing: border-box;
        }

        .film-strip-container::-webkit-scrollbar {
          height: 8px;
        }
        .film-strip-container::-webkit-scrollbar-track {
          background: #0d0809;
        }
        .film-strip-container::-webkit-scrollbar-thumb {
          background-color: var(--accent-gold);
          border-radius: 4px;
        }

        .film-frame {
          flex: 0 0 160px;
          height: 220px;
          background: #000;
          border-left: 4px solid #1a1112;
          border-right: 4px solid #1a1112;
          padding: 8px;
          display: flex;
          flex-direction: column;
          position: relative;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.165, 0.84, 0.44, 1);
          box-sizing: border-box;
        }

        .film-frame:hover {
          transform: scale(1.06) translateY(-4px);
          border-left-color: var(--accent-gold);
          border-right-color: var(--accent-gold);
          z-index: 10;
        }

        .film-frame-img {
          width: 100%;
          height: 160px;
          object-fit: cover;
          filter: sepia(0.65) contrast(1.1) brightness(0.85);
          transition: all 0.4s ease;
          border-radius: 1px;
        }

        .film-frame:hover .film-frame-img {
          filter: none;
        }

        .film-frame-number {
          color: var(--accent-gold);
          font-family: monospace;
          font-size: 0.7rem;
          text-align: center;
          margin-top: 8px;
          letter-spacing: 0.05em;
          opacity: 0.8;
        }

        .film-sprocket-holes {
          position: absolute;
          left: 0;
          right: 0;
          display: flex;
          justify-content: space-around;
          padding: 0 6px;
        }

        .film-sprocket-holes.top {
          top: -8px;
        }

        .film-sprocket-holes.bottom {
          bottom: -8px;
        }

        .film-sprocket-holes span {
          width: 14px;
          height: 7px;
          background: #0d0809;
          border-radius: 1px;
          display: block;
        }
      `}} />
    </div>
  );
};

export default CameraRollStrip;
