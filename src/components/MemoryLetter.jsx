import React, { useState, useEffect, useRef } from 'react';
import '../Letter.css';

const MemoryLetter = ({ isPlayingMusic, onToggleMusic, selectedSong }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSkipped, setIsSkipped] = useState(false);

  const paragraphs = [
    {
      text: "Dear Mom and Dad, Happy 21st Anniversary ❤️. Watching both of you together has always taught us what true love, care, patience, and family mean. Every sacrifice you made, every smile you shared, and every moment you spent building this family is something we will always admire.",
      img: '/takeout/IMG-20241101-WA0071.jpg' // Sibling childhood memory photo
    },
    {
      text: "Thank you for giving us the warmest home, endless support, and the most beautiful memories. Every family vacation, sunday gossip, and small advice session is a brick of gold in our hearts. The love between you both is the reason our family feels so complete and special.",
      img: '/takeout/20241101_172104.jpg' // Mom and Dad smiling
    },
    {
      text: "No matter how many years pass, seeing you both together, sharing small smiles over morning tea cups, still feels magical. We wish you many more years filled with health, laughter, peace, and endless love. Happy Anniversary to the most beautiful couple in our lives ❤️",
      img: '/takeout/20250527_083632.jpg' // Sleek modern couple photo
    }
  ];

  // Open letter action
  const handleOpenLetter = () => {
    setIsOpen(true);
    setIsSkipped(false);
    
    // Play tearing paper sound (synthesized using Web Audio API)
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const bufferSize = audioCtx.sampleRate * 0.4;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      
      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;
      
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1000;
      
      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.35);
      
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      
      noise.start();
    } catch (e) {
      console.log('Web Audio not supported or blocked');
    }

    // Trigger main background music starting from 10 seconds onwards!
    if (!isPlayingMusic) {
      onToggleMusic(true);
    }
  };

  const handleCloseLetter = () => {
    setIsOpen(false);
  };

  const handleSkipAnimation = () => {
    setIsSkipped(true);
  };

  // Helper to split a paragraph text into words with staggered animation delays
  const renderStaggeredWords = (text, paraIndex, startOffset) => {
    const words = text.split(' ');
    let currentGlobalIndex = startOffset;

    return words.map((word, wordIndex) => {
      const globalIdx = currentGlobalIndex++;
      const delay = isSkipped ? '0s' : `${globalIdx * 0.06}s`;
      return (
        <span
          key={wordIndex}
          className="typewriter-word"
          style={{
            animationDelay: delay,
            animationFillMode: 'forwards'
          }}
        >
          {word}
        </span>
      );
    });
  };

  // Calculate paragraph word offsets to chain typewriter timing correctly
  let wordOffsetCounter = 0;
  const paragraphWordsData = paragraphs.map((p) => {
    const start = wordOffsetCounter;
    const len = p.text.split(' ').length;
    wordOffsetCounter += len;
    return { start, len };
  });

  return (
    <section id="letter" style={{ minHeight: '60svh' }}>
      <h2 className="section-title">A Message of Love</h2>
      <p style={{
        textAlign: 'center',
        maxWidth: '500px',
        margin: '-30px auto 40px auto',
        color: 'var(--text-secondary)'
      }}>
        We have sealed a piece of our hearts inside this virtual letter. Click the wax seal to tear the envelope open.
      </p>

      {/* Envelope seal button */}
      {!isOpen && (
        <div className="envelope-container" onClick={handleOpenLetter}>
          <div className="envelope-wrapper">
            <div className="envelope-back"></div>
            <div className="envelope-flap"></div>
            <div className="envelope-seal"></div>
          </div>
        </div>
      )}
      {!isOpen && (
        <div style={{ textAlign: 'center', marginTop: '-20px' }}>
          <span className="envelope-btn-text">Click Seal to Open Envelope ❤️</span>
        </div>
      )}

      {/* Parchment Open Letter Modal */}
      {isOpen && (
        <div className="letter-overlay">
          <div className="letter-container">
            <div className="letter-paper-crease"></div>

            {/* Notebook header details */}
            <div className="letter-header">
              <span className="letter-date">May 27, 2026</span>
              
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                {/* Song Selection Dropdown */}
                <select 
                  className="letter-song-select"
                  value={selectedSong}
                  onChange={(e) => onToggleMusic(true, e.target.value)}
                  aria-label="Select Anniversary Background Song"
                >
                  <option value="/music.m4a">🎵 Classic Love Piano</option>
                  <option value="/music1.m4a">🎻 Nostalgic Violin Strings</option>
                  <option value="/music2.m4a">🎸 Acoustic Soft Harmony</option>
                  <option value="/music3.m4a">🎺 Sweet Symphonic Dream</option>
                </select>

                <div 
                  className="letter-audio-indicator" 
                  onClick={() => onToggleMusic(!isPlayingMusic)}
                  style={{ cursor: 'pointer' }}
                >
                  <span>{isPlayingMusic ? 'Mute' : 'Play'}</span>
                  <div className={`music-wave ${isPlayingMusic ? '' : 'music-paused'}`}>
                    <span className="music-bar"></span>
                    <span className="music-bar"></span>
                    <span className="music-bar"></span>
                    <span className="music-bar"></span>
                  </div>
                </div>
              </div>
            </div>

            {/* Notebook body content */}
            <div className="letter-body">
              <span className="letter-salutation">Dear Mom and Dad,</span>

              {paragraphs.map((p, index) => {
                const offsets = paragraphWordsData[index];
                return (
                  <div key={index} className="letter-paragraph-block">
                    <div className="letter-text-content">
                      {renderStaggeredWords(p.text, index, offsets.start)}
                    </div>
                    {p.img && (
                      <div 
                        className="letter-polaroid"
                        style={{
                          '--letter-photo-rot': index % 2 === 0 ? '-3.5deg' : '2.8deg',
                          animation: `zoomIn 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards`,
                          opacity: 1
                        }}
                      >
                        <img 
                          src={p.img} 
                          className="letter-polaroid-img" 
                          alt="Nostalgic family memory snap"
                          onError={(e) => { e.target.src = '/takeout/IMG20251206121929.jpg'; }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Combined signature of Devashri and Devashish */}
              <div 
                className="letter-signature"
                style={{
                  animation: isSkipped ? 'none' : `fadeInUp 0.8s ease forwards`,
                  animationDelay: isSkipped ? '0s' : `${wordOffsetCounter * 0.06}s`,
                  opacity: isSkipped ? 1 : 0
                }}
              >
                <div className="letter-signature-tag">With endless gratitude & love,</div>
                Devashri & Devashish ❤️
              </div>
            </div>

            {/* Modal Bottom Actions */}
            <div className="letter-controls">
              {!isSkipped && (
                <button className="letter-btn letter-btn-secondary" onClick={handleSkipAnimation}>
                  Skip Typing Animation
                </button>
              )}
              {isSkipped && <div />}
              <button className="letter-btn letter-btn-primary" onClick={handleCloseLetter}>
                Seal Envelope Back
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default MemoryLetter;
