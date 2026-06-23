// ============================================
// HERO  — sky blue animated banner
// ============================================

import React, { useEffect, useRef } from 'react'

// Floating clouds background
function Clouds() {
  return (
    <div className="clouds" aria-hidden="true">
      <span className="cloud c1">☁️</span>
      <span className="cloud c2">⛅</span>
      <span className="cloud c3">☁️</span>
      <span className="cloud c4">☁️</span>
    </div>
  )
}

function Hero() {
  const headingRef = useRef(null)

  // Animate heading letters in one by one
  useEffect(() => {
    const el = headingRef.current
    if (!el) return
    el.style.animation = 'fadeSlideUp 0.8s ease forwards'
  }, [])

  return (
    <>
      <style>{`
        .hero {
          position: relative;
          background: linear-gradient(160deg, #0077B6 0%, #00BFFF 55%, #87CEEB 100%);
          padding: 5rem 1.5rem 4rem;
          overflow: hidden;
          min-height: 380px;
          display: flex;
          align-items: center;
        }

        /* animated wave at the bottom */
        .hero::after {
          content: '';
          position: absolute;
          bottom: -2px; left: 0;
          width: 100%; height: 60px;
          background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 60'%3E%3Cpath fill='%23F0FAFF' d='M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z'/%3E%3C/svg%3E") no-repeat bottom/cover;
        }

        /* Clouds */
        .clouds {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }
        .cloud {
          position: absolute;
          font-size: clamp(2rem, 5vw, 4rem);
          opacity: 0.35;
          animation: drift 8s ease-in-out infinite;
        }
        @keyframes drift {
          0%, 100% { transform: translateX(0);    }
          50%       { transform: translateX(30px); }
        }
        .c1 { top: 10%; left:  5%; animation-delay: 0s;   animation-duration: 9s;  }
        .c2 { top: 20%; left: 25%; animation-delay: 2s;   animation-duration: 11s; }
        .c3 { top:  8%; right: 8%; animation-delay: 1s;   animation-duration: 8s;  }
        .c4 { top: 45%; right:20%; animation-delay: 3.5s; animation-duration: 13s; }

        /* Content */
        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 580px;
          animation: fadeSlideUp 0.8s ease forwards;
          opacity: 0;
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0);    }
        }

        .hero-sub {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: rgba(255,255,255,0.2);
          color: #fff;
          font-weight: 700;
          font-size: 0.9rem;
          padding: 0.3rem 0.9rem;
          border-radius: 50px;
          margin-bottom: 1rem;
          backdrop-filter: blur(6px);
          border: 1px solid rgba(255,255,255,0.3);
          animation: fadeSlideUp 0.7s 0.1s ease forwards;
          opacity: 0;
        }

        .hero-title {
          font-family: 'Fredoka One', cursive;
          font-size: clamp(2.2rem, 5.5vw, 3.4rem);
          color: #fff;
          line-height: 1.15;
          margin-bottom: 1.1rem;
          text-shadow: 0 4px 16px rgba(0,0,0,0.18);
          animation: fadeSlideUp 0.7s 0.2s ease forwards;
          opacity: 0;
        }
        .hero-title span {
          color: #FFD93D;
          text-shadow: 0 3px 12px rgba(255,217,61,0.4);
        }

        .hero-desc {
          font-size: 1.05rem;
          color: rgba(255,255,255,0.92);
          margin-bottom: 2rem;
          line-height: 1.7;
          max-width: 480px;
          animation: fadeSlideUp 0.7s 0.35s ease forwards;
          opacity: 0;
        }

        /* Buttons row */
        .hero-btns {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          animation: fadeSlideUp 0.7s 0.5s ease forwards;
          opacity: 0;
        }
        .hero-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: #FFD93D;
          color: #0A2540;
          padding: 0.85rem 2rem;
          border-radius: 50px;
          font-weight: 800;
          font-size: 1.05rem;
          box-shadow: 0 8px 24px rgba(255,217,61,0.45);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .hero-btn-primary:hover {
          transform: translateY(-3px) scale(1.04);
          box-shadow: 0 12px 32px rgba(255,217,61,0.6);
        }
        .hero-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255,255,255,0.18);
          color: #fff;
          padding: 0.85rem 2rem;
          border-radius: 50px;
          font-weight: 800;
          font-size: 1.05rem;
          border: 2px solid rgba(255,255,255,0.5);
          backdrop-filter: blur(6px);
          transition: background 0.2s, transform 0.2s;
        }
        .hero-btn-secondary:hover {
          background: rgba(255,255,255,0.28);
          transform: translateY(-3px);
        }

        /* Stats bar */
        .hero-stats {
          position: absolute;
          bottom: 80px; right: 1.5rem;
          z-index: 2;
          display: flex;
          flex-direction: column;
          gap: 0.7rem;
          animation: fadeSlideUp 0.7s 0.6s ease forwards;
          opacity: 0;
        }
        .stat-card {
          background: rgba(255,255,255,0.22);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.35);
          border-radius: 14px;
          padding: 0.6rem 1rem;
          text-align: center;
          color: #fff;
        }
        .stat-num {
          font-family: 'Fredoka One', cursive;
          font-size: 1.4rem;
          color: #FFD93D;
          display: block;
          line-height: 1;
        }
        .stat-label {
          font-size: 0.68rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.6px;
          opacity: 0.9;
        }

        /* Floating emojis */
        .hero-emojis {
          position: absolute;
          right: 3%;
          top: 50%;
          transform: translateY(-50%);
          z-index: 2;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.2rem;
          pointer-events: none;
        }
        .hero-emojis span {
          font-size: clamp(2rem, 3.5vw, 3rem);
          display: flex;
          align-items: center;
          justify-content: center;
          animation: float 3s ease-in-out infinite;
          filter: drop-shadow(0 4px 10px rgba(0,0,0,0.2));
        }
        @keyframes float {
          0%, 100% { transform: translateY(0);    }
          50%       { transform: translateY(-14px);}
        }
        .fe1 { animation-delay: 0.0s; }
        .fe2 { animation-delay: 0.4s; }
        .fe3 { animation-delay: 0.8s; }
        .fe4 { animation-delay: 1.2s; }
        .fe5 { animation-delay: 1.6s; }
        .fe6 { animation-delay: 2.0s; }

        @media (max-width: 900px) {
          .hero-stats   { display: none; }
          .hero-emojis  { opacity: 0.25; right: -10px; }
        }
        @media (max-width: 640px) {
          .hero { padding: 3.5rem 1rem 3.5rem; }
          .hero-emojis { display: none; }
        }
      `}</style>

      <section className="hero">
        <Clouds />

        {/* Main content */}
        <div className="hero-content">
          <span className="hero-sub">🎉 Welcome to the Most Fun Store!</span>
          <h1 className="hero-title">
            Discover Amazing<br />
            <span>Toys &amp; Games</span>
          </h1>
          <p className="hero-desc">
            Quality toys that spark imagination, learning, and endless joy
            for kids of all ages. Safe, colorful &amp; loved by thousands!
          </p>
          <div className="hero-btns">
            <a href="#products" className="hero-btn-primary">Shop Now 🛍️</a>
            <a href="#contact"  className="hero-btn-secondary">Learn More →</a>
          </div>
        </div>

        {/* Stat cards */}
        <div className="hero-stats">
          <div className="stat-card">
            <span className="stat-num">50+</span>
            <span className="stat-label">Toy Types</span>
          </div>
          <div className="stat-card">
            <span className="stat-num">10K+</span>
            <span className="stat-label">Happy Kids</span>
          </div>
          <div className="stat-card">
            <span className="stat-num">★ 4.9</span>
            <span className="stat-label">Rating</span>
          </div>
        </div>

        {/* Floating emoji decorations */}
        <div className="hero-emojis" aria-hidden="true">
          <span className="fe1">🧸</span>
          <span className="fe2">🚀</span>
          <span className="fe3">🎨</span>
          <span className="fe4">🏎️</span>
          <span className="fe5">🧩</span>
          <span className="fe6">🦕</span>
        </div>
      </section>
    </>
  )
}

export default Hero
