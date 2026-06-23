// ============================================
// HEADER  — sky blue sticky nav + animated logo
// ============================================

import React, { useEffect, useState } from 'react'
import { useCart } from '../../context/CartContext'

function Header({ onCartOpen }) {
  const { totalItems } = useCart()
  const [scrolled, setScrolled] = useState(false)

  // Add shadow when user scrolls down
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <style>{`
        .header {
          position: sticky;
          top: 0;
          z-index: 100;
          background: linear-gradient(135deg, #0077B6 0%, #00BFFF 100%);
          transition: box-shadow 0.3s;
        }
        .header.scrolled {
          box-shadow: 0 4px 24px rgba(0, 119, 182, 0.45);
        }
        .header-inner {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 1.5rem;
          height: 68px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }

        /* Logo */
        .logo { display: flex; align-items: center; gap: 0.55rem; }
        .logo-emoji {
          font-size: 2.1rem;
          display: inline-block;
          animation: wiggle 2.5s ease-in-out infinite;
        }
        @keyframes wiggle {
          0%, 100% { transform: rotate(-6deg); }
          50%       { transform: rotate(6deg);  }
        }
        .logo-name {
          font-family: 'Fredoka One', cursive;
          font-size: 1.85rem;
          color: #fff;
          line-height: 1;
          text-shadow: 2px 2px 0 rgba(0,0,0,0.18);
          letter-spacing: 1px;
        }
        .logo-tag {
          display: block;
          font-size: 0.67rem;
          color: rgba(255,255,255,0.85);
          font-weight: 700;
          letter-spacing: 0.8px;
          text-transform: uppercase;
        }

        /* Nav */
        .nav { display: flex; gap: 1.5rem; }
        .nav a {
          color: rgba(255,255,255,0.9);
          font-weight: 700;
          font-size: 0.95rem;
          position: relative;
          transition: color 0.2s;
          padding-bottom: 3px;
        }
        .nav a::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 2px;
          background: #FFD93D;
          border-radius: 2px;
          transition: width 0.25s;
        }
        .nav a:hover { color: #FFD93D; }
        .nav a:hover::after { width: 100%; }

        /* Cart button */
        .cart-btn {
          position: relative;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          background: #fff;
          color: #0077B6;
          border-radius: 50px;
          padding: 0.5rem 1.3rem;
          font-weight: 800;
          font-size: 0.95rem;
          box-shadow: 0 4px 14px rgba(0,0,0,0.15);
          transition: transform 0.2s, box-shadow 0.2s;
          animation: pulseGlow 3s ease-in-out infinite;
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 4px 14px rgba(0,119,182,0.25); }
          50%       { box-shadow: 0 4px 22px rgba(0,191,255,0.5);  }
        }
        .cart-btn:hover {
          transform: translateY(-2px) scale(1.04);
          box-shadow: 0 8px 22px rgba(0,119,182,0.35);
        }
        .cart-btn .cart-icon { font-size: 1.15rem; }

        /* Badge */
        .cart-badge {
          position: absolute;
          top: -7px; right: -7px;
          background: #FFD93D;
          color: #0A2540;
          font-size: 0.68rem;
          font-weight: 900;
          width: 20px; height: 20px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid #fff;
          animation: pop 0.3s ease;
        }
        @keyframes pop {
          0%   { transform: scale(0);   }
          70%  { transform: scale(1.35);}
          100% { transform: scale(1);   }
        }

        @media (max-width: 640px) {
          .nav { display: none; }
          .logo-name { font-size: 1.5rem; }
        }
      `}</style>

      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-inner">

          <div className="logo">
            <span className="logo-emoji">🧸</span>
            <div>
              <span className="logo-name">ToyLand</span>
              <span className="logo-tag">Fun for Every Age!</span>
            </div>
          </div>

          <nav className="nav">
            <a href="#products">Shop</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>

          <button className="cart-btn" onClick={onCartOpen} aria-label="Open cart">
            <span className="cart-icon">🛒</span>
            Cart
            {totalItems > 0 && (
              <span className="cart-badge">{totalItems}</span>
            )}
          </button>

        </div>
      </header>
    </>
  )
}

export default Header
