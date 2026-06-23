// ============================================
// FOOTER  — sky blue theme
// ============================================

import React from 'react'

function Footer() {
  return (
    <>
      <style>{`
        .footer {
          background: linear-gradient(160deg, #003F6B 0%, #0077B6 100%);
          color: #b3d9f0;
          padding-top: 3.5rem;
          margin-top: 2rem;
          position: relative;
          overflow: hidden;
        }
        /* Top wave */
        .footer::before {
          content: '';
          position: absolute;
          top: -2px; left: 0;
          width: 100%; height: 60px;
          background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 60'%3E%3Cpath fill='%23F0FAFF' d='M0,30 C360,0 1080,60 1440,30 L1440,0 L0,0 Z'/%3E%3C/svg%3E") no-repeat top/cover;
        }
        .footer-inner {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 1.5rem 2.5rem;
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.5fr;
          gap: 2rem;
          position: relative;
          z-index: 1;
        }
        .footer-logo {
          display: block;
          font-family: 'Fredoka One', cursive;
          font-size: 1.7rem;
          color: #fff;
          margin-bottom: 0.6rem;
          text-shadow: 0 2px 8px rgba(0,0,0,0.2);
        }
        .footer-desc {
          font-size: 0.88rem;
          line-height: 1.65;
          color: #9ccee8;
        }
        .footer-col h4 {
          color: #FFD93D;
          font-size: 0.88rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.9px;
          margin-bottom: 0.85rem;
        }
        .footer-col ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
        }
        .footer-col ul a {
          font-size: 0.88rem;
          color: #9ccee8;
          transition: color 0.2s, padding-left 0.2s;
          display: block;
        }
        .footer-col ul a:hover { color: #fff; padding-left: 4px; }
        .footer-col p {
          font-size: 0.88rem;
          margin-bottom: 0.45rem;
          color: #9ccee8;
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }
        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.12);
          padding: 1.2rem 1.5rem;
          text-align: center;
          font-size: 0.82rem;
          color: rgba(255,255,255,0.4);
          position: relative;
          z-index: 1;
        }
        .footer-bottom strong { color: rgba(255,255,255,0.7); }

        @media (max-width: 768px) {
          .footer-inner { grid-template-columns: 1fr 1fr; }
          .footer-brand  { grid-column: 1 / -1; }
        }
        @media (max-width: 480px) {
          .footer-inner { grid-template-columns: 1fr; }
        }
      `}</style>

      <footer className="footer" id="contact">
        <div className="footer-inner">

          <div className="footer-brand">
            <span className="footer-logo">🧸 ToyLand</span>
            <p className="footer-desc">
              Bringing smiles to children everywhere, one toy at a time.
              Quality, safety, and fun — that's our promise.
            </p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#products">Shop Now</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Categories</h4>
            <ul>
              <li><a href="#products">Plush Toys</a></li>
              <li><a href="#products">STEM Kits</a></li>
              <li><a href="#products">Vehicles</a></li>
              <li><a href="#products">Creative Arts</a></li>
            </ul>
          </div>

          <div className="footer-col" id="about">
            <h4>Contact Us</h4>
            <p><span>📧</span> hello@toyland.com</p>
            <p><span>📞</span> +1 (800) TOY-LAND</p>
            <p><span>🏠</span> Fun Street, Toy City</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2024 <strong>ToyLand 🧸</strong> — Made with ❤️ for kids everywhere</p>
        </div>
      </footer>
    </>
  )
}

export default Footer
