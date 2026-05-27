import React, { useState, useEffect, useRef } from 'react';
import WelcomeCover from './components/WelcomeCover';
import StoryTimeline from './components/StoryTimeline';
import ScrapbookGallery from './components/ScrapbookGallery';
import CameraRollStrip from './components/CameraRollStrip';
import MemoryLetter from './components/MemoryLetter';
import MemoryReels from './components/MemoryReels';

function App() {
  const [theme, setTheme] = useState('light');
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [selectedSong, setSelectedSong] = useState('/music2.m4a');
  const audioRef = useRef(null);

  // Scroll to next section handler
  const handleScrollToTimeline = () => {
    const timelineSec = document.getElementById('timeline');
    if (timelineSec) {
      timelineSec.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Toggle Theme between Champagne Light and Rose Burgundy Dark
  const handleToggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  // Global music toggle and source switcher
  const handleToggleMusic = (shouldPlay, songPath) => {
    let playTarget = shouldPlay;
    if (playTarget === undefined) {
      playTarget = !isPlayingMusic;
    }

    if (songPath && songPath !== selectedSong) {
      setSelectedSong(songPath);
      setIsPlayingMusic(true);
      return;
    }

    if (playTarget) {
      // Force starting from 10 seconds onwards if the song is just beginning
      if (audioRef.current.currentTime < 10) {
        audioRef.current.currentTime = 10;
      }
      audioRef.current.play()
        .then(() => setIsPlayingMusic(true))
        .catch((e) => console.log('Audio play blocked by browser autoplay rules: ', e));
    } else {
      audioRef.current.pause();
      setIsPlayingMusic(false);
    }
  };

  // Synchronize dynamic track switching and skip to 10s
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = selectedSong;
      audioRef.current.load();
      if (isPlayingMusic) {
        const playAndSeek = () => {
          audioRef.current.currentTime = 10;
          audioRef.current.play()
            .catch((e) => console.log('Audio playing blocked: ', e));
        };
        // Ensure audio metadata is ready before seeking to 10s
        audioRef.current.oncanplay = () => {
          playAndSeek();
          audioRef.current.oncanplay = null; // Clean up
        };
      }
    }
  }, [selectedSong]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'light');
  }, []);

  return (
    <>
      {/* Hidden Global Audio Element loop-binder */}
      <audio 
        ref={audioRef} 
        loop 
        preload="auto"
      />

      {/* Floating Ambient Controls bar */}
      <div className="ambient-controls">
        {/* Toggle Theme button */}
        <button 
          className="control-btn" 
          onClick={handleToggleTheme}
          aria-label="Toggle Theme"
          title="Toggle Theme Mode"
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>

        {/* Toggle Music button */}
        <button 
          className="control-btn" 
          onClick={() => handleToggleMusic()}
          aria-label="Toggle Background Music"
          title={isPlayingMusic ? 'Mute Music' : 'Play Music'}
        >
          <div className={`music-wave ${isPlayingMusic ? '' : 'music-paused'}`}>
            <span className="music-bar"></span>
            <span className="music-bar"></span>
            <span className="music-bar"></span>
            <span className="music-bar"></span>
          </div>
        </button>
      </div>

      {/* Main Single Page Layout Sections */}
      <WelcomeCover onScrollNext={handleScrollToTimeline} />
      <StoryTimeline />
      
      {/* 3D Stacked Polaroid Card Scrapbook */}
      <ScrapbookGallery 
        isPlayingMusic={isPlayingMusic}
        onToggleMusic={handleToggleMusic}
      />

      {/* Vintage undeveloped horizontal camera strip with sprocket holes */}
      <CameraRollStrip 
        isPlayingMusic={isPlayingMusic}
        onToggleMusic={handleToggleMusic}
      />
      
      {/* Heartfelt waxed-envelope animated page letter */}
      <MemoryLetter 
        isPlayingMusic={isPlayingMusic} 
        onToggleMusic={handleToggleMusic} 
        selectedSong={selectedSong}
      />
      
      {/* 3D Stacked video film reels */}
      <MemoryReels 
        isPlayingMusic={isPlayingMusic}
        onToggleMusic={handleToggleMusic}
      />
    </>
  );
}

export default App;
