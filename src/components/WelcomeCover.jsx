import React, { useState, useEffect } from 'react';

const WelcomeCover = ({ onScrollNext }) => {
  const [timeLeft, setTimeLeft] = useState({
    years: 21,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const [petals, setPetals] = useState([]);

  useEffect(() => {
    // Exact wedding date: May 27, 2005
    const weddingDate = new Date('2005-05-27T00:00:00');

    const updateTimer = () => {
      const now = new Date();
      const difference = now - weddingDate;

      if (difference > 0) {
        // Calculate exact calendar years and remaining days/hours/minutes/seconds
        let years = now.getFullYear() - weddingDate.getFullYear();
        let monthDiff = now.getMonth() - weddingDate.getMonth();
        let dayDiff = now.getDate() - weddingDate.getDate();

        // Adjust years if anniversary hasn't happened yet in the current year
        if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
          years--;
        }

        // Standard countdown/countup maths for total days left
        const totalSecs = Math.floor(difference / 1000);
        const totalMins = Math.floor(totalSecs / 60);
        const totalHours = Math.floor(totalMins / 60);
        const totalDays = Math.floor(totalHours / 24);

        // Days since last anniversary
        const lastAnniversary = new Date(weddingDate);
        lastAnniversary.setFullYear(weddingDate.getFullYear() + years);
        
        const diffSinceAnniversary = now - lastAnniversary;
        const days = Math.floor(diffSinceAnniversary / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diffSinceAnniversary % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diffSinceAnniversary % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diffSinceAnniversary % (1000 * 60)) / 1000);

        setTimeLeft({ years, days, hours, minutes, seconds });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    // Initialize 25 falling petals with random delays and sizes
    const newPetals = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 12 + 8,
      delay: Math.random() * 15,
      duration: Math.random() * 10 + 12,
      type: Math.floor(Math.random() * 3) + 1
    }));
    setPetals(newPetals);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hero-section">
      {/* Floating Petals Layer */}
      <div className="petals-container">
        {petals.map((petal) => (
          <span
            key={petal.id}
            className={`petal petal-type-${petal.type}`}
            style={{
              left: `${petal.left}%`,
              width: `${petal.size}px`,
              height: `${petal.size * 1.2}px`,
              animationDelay: `${petal.delay}s`,
              animationDuration: `${petal.duration}s`
            }}
          />
        ))}
      </div>

      <div className="hero-subtitle">Celebrating 21 Years of Beautiful Memories</div>
      <h1 className="hero-main-title">Happy 21st Anniversary</h1>
      <div className="hero-names">Mom & Dad</div>

      <p style={{
        maxWidth: '550px',
        color: 'var(--text-secondary)',
        fontSize: '1.05rem',
        marginBottom: '20px',
        fontStyle: 'italic'
      }}>
        "A marriage that inspired our family, a love that defined our home. 21 years of patience, support, and endless care."
      </p>

      {/* Love Timer */}
      <div className="timer-container">
        <div className="timer-box glass-panel">
          <span className="timer-value">{timeLeft.years}</span>
          <span className="timer-label">Years</span>
        </div>
        <div className="timer-box glass-panel">
          <span className="timer-value">{timeLeft.days}</span>
          <span className="timer-label">Days</span>
        </div>
        <div className="timer-box glass-panel">
          <span className="timer-value">{timeLeft.hours}</span>
          <span className="timer-label">Hours</span>
        </div>
        <div className="timer-box glass-panel">
          <span className="timer-value">{timeLeft.seconds}</span>
          <span className="timer-label">Secs</span>
        </div>
      </div>

      {/* Scroll Down Hint */}
      <div className="scroll-indicator" onClick={onScrollNext} aria-label="Scroll to Timeline">
        <span>↓</span>
      </div>
    </div>
  );
};

export default WelcomeCover;
