import React from 'react';

const StoryTimeline = () => {
  const milestoneData = [
    {
      year: '2005',
      title: 'Our Timeless Union',
      date: 'May 27, 2005',
      desc: 'On this magical day, Mom and Dad held hands and took their wedding vows, promising a lifetime of patient love, mutual support, and care. They set out to build the beautiful foundation of our family.',
      img: '/takeout/IMG-20241101-WA0048.jpg'
    },
    {
      year: '2006',
      title: 'Daughter Devashri Born',
      date: 'February 26, 2006',
      desc: 'Our family welcomed its first bundle of light! Devashri was born, filling their hearts with first steps, adorable babbles, and the pure, endless joy of becoming parents.',
      img: '/takeout/20241101_172050.jpg'
    },
    {
      year: '2010',
      title: 'Son Devashish Born',
      date: 'June 13, 2010',
      desc: 'Our family was perfectly completed! Devashish was born, completing the circle of warmth. From childhood bickers to holding hands, Mom and Dad gave us the most complete and complete childhood memories.',
      img: '/takeout/20241101_172208.jpg'
    },
    {
      year: '2018',
      title: 'Unforgettable Family Road Trips',
      date: 'Summer Adventures',
      desc: 'Years of hard work, career growth, and raising kids blossomed into gorgeous family travels. Every holiday and laughter shared built memory bridges that we will cherish forever.',
      img: '/takeout/20250914_190746.jpg'
    },
    {
      year: '2024',
      title: 'Two Decades of Strength',
      date: '20 Years of Togetherness',
      desc: 'Through life’s tests and celebrations, seeing Mom and Dad support and lift each other has been our greatest inspiration. Their patient partnership is the compass of our family.',
      img: '/takeout/20250330_134142-COLLAGE.jpg'
    },
    {
      year: '2026',
      title: 'Celebrating exactly 21 Years!',
      date: 'May 27, 2026 (Today ❤️)',
      desc: 'Today, as they complete 21 years of marriage and step into their 22nd, we are filled with immense gratitude. Happy 21st Anniversary to the best parents and the most beautiful couple in the world!',
      img: '/takeout/20260308_180027-COLLAGE.jpg'
    }
  ];

  return (
    <section id="timeline">
      <h2 className="section-title">Our Story</h2>
      <p style={{
        textAlign: 'center',
        maxWidth: '550px',
        margin: '-30px auto 50px auto',
        color: 'var(--text-secondary)'
      }}>
        Tracing the timeless footprints of Mom and Dad's 21 years of love, starting from their wedding to the completion of our family.
      </p>
      
      <div className="timeline-container">
        <div className="timeline-line"></div>
        
        {milestoneData.map((item, index) => (
          <div key={index} className="timeline-item timeline-visible">
            <div className="timeline-dot"></div>
            
            <div className="timeline-content glass-panel">
              <span className="timeline-year">{item.year}</span>
              <div style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.85rem',
                color: 'var(--accent-rose)',
                fontWeight: '600',
                marginBottom: '8px'
              }}>
                {item.date}
              </div>
              <h3 className="timeline-title">{item.title}</h3>
              <p className="timeline-desc">{item.desc}</p>
              {item.img && (
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="timeline-img"
                  loading="lazy" 
                  onError={(e) => { e.target.src = '/takeout/IMG20251206121929.jpg'; }}
                />
              )}
            </div>
          </div>
        ))}
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .timeline-visible {
          opacity: 1 !important;
          transform: none !important;
        }
        .timeline-content {
          transition: all 0.3s ease;
        }
        .timeline-content:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-lg), 0 0 15px var(--accent-gold-glow);
          border-color: var(--accent-gold);
        }
      `}} />
    </section>
  );
};

export default StoryTimeline;
